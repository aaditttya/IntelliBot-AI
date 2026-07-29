import json
from collections.abc import Generator

import httpx

from config import settings
from app.ai.providers.base_provider import BaseAIProvider


SYSTEM_PROMPT = """
You are IntelliBot AI, a professional AI assistant.

Rules:
- Answer accurately.
- Never invent facts.
- Explain technical topics clearly.
- Maintain conversation context.
- Use Markdown formatting when useful.
"""


class OllamaProvider(BaseAIProvider):

    @staticmethod
    def get_chat_url() -> str:
        """
        Return the complete Ollama chat API URL.

        This also prevents configuration errors when OLLAMA_URL
        contains only the Ollama server base URL.
        """

        base_url = settings.OLLAMA_URL.rstrip("/")

        if base_url.endswith("/api/chat"):
            return base_url

        return f"{base_url}/api/chat"

    def prepare_messages(
        self,
        messages: list[dict[str, str]]
    ) -> list[dict[str, str]]:

        return [
            {
                "role": "system",
                "content": SYSTEM_PROMPT.strip()
            },
            *messages
        ]

    def generate_response(
        self,
        messages: list[dict[str, str]]
    ) -> str:

        payload = {
            "model": settings.OLLAMA_MODEL,
            "messages": self.prepare_messages(messages),
            "stream": False,
            "options": {
                "temperature": settings.OLLAMA_TEMPERATURE
            }
        }

        timeout = httpx.Timeout(
            connect=10.0,
            read=float(settings.OLLAMA_TIMEOUT),
            write=30.0,
            pool=10.0
        )

        try:
            response = httpx.post(
                self.get_chat_url(),
                json=payload,
                timeout=timeout
            )

            response.raise_for_status()

            response_data = response.json()

            message = response_data.get("message", {})
            assistant_content = message.get("content", "").strip()

            if not assistant_content:
                raise RuntimeError(
                    "Ollama returned an empty assistant response."
                )

            return assistant_content

        except httpx.ConnectError as error:
            raise RuntimeError(
                "Could not connect to Ollama. "
                "Make sure Ollama is running on port 11434."
            ) from error

        except httpx.TimeoutException as error:
            raise RuntimeError(
                "Ollama took too long to generate a response."
            ) from error

        except httpx.HTTPStatusError as error:
            raise RuntimeError(
                "Ollama API request failed with status "
                f"{error.response.status_code}: "
                f"{error.response.text}"
            ) from error

        except (KeyError, ValueError, TypeError) as error:
            raise RuntimeError(
                "Ollama returned an invalid response format."
            ) from error

    def stream_response(
        self,
        messages: list[dict[str, str]]
    ) -> Generator[str, None, None]:

        payload = {
            "model": settings.OLLAMA_MODEL,
            "messages": self.prepare_messages(messages),
            "stream": True,
            "options": {
                "temperature": settings.OLLAMA_TEMPERATURE
            }
        }

        timeout = httpx.Timeout(
            connect=10.0,
            read=float(settings.OLLAMA_TIMEOUT),
            write=30.0,
            pool=10.0
        )

        try:
            with httpx.stream(
                method="POST",
                url=self.get_chat_url(),
                json=payload,
                timeout=timeout
            ) as response:

                response.raise_for_status()

                for line in response.iter_lines():

                    if not line:
                        continue

                    data = json.loads(line)

                    message = data.get("message", {})
                    content = message.get("content", "")

                    if content:
                        yield content

                    if data.get("done", False):
                        break

        except httpx.ConnectError as error:
            raise RuntimeError(
                "Could not connect to Ollama. "
                "Make sure Ollama is running on port 11434."
            ) from error

        except httpx.TimeoutException as error:
            raise RuntimeError(
                "Ollama streaming response timed out."
            ) from error

        except httpx.HTTPStatusError as error:
            raise RuntimeError(
                "Ollama streaming request failed with status "
                f"{error.response.status_code}: "
                f"{error.response.text}"
            ) from error