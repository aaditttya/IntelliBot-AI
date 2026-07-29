from collections.abc import Generator

from app.ai.providers.ollama_provider import OllamaProvider


class AIService:

    def __init__(self):

        self.provider = OllamaProvider()

    def generate_response(
        self,
        messages: list[dict[str, str]]
    ) -> str:

        return self.provider.generate_response(
            messages
        )

    def stream_response(
        self,
        messages: list[dict[str, str]]
    ) -> Generator[str, None, None]:

        yield from self.provider.stream_response(
            messages
        )