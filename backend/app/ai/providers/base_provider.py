from abc import ABC, abstractmethod


class BaseAIProvider(ABC):

    @abstractmethod
    def generate_response(
        self,
        messages: list[dict[str, str]]
    ) -> str:
        """
        Generate a complete AI response.
        """
        pass

    @abstractmethod
    def stream_response(
        self,
        messages: list[dict[str, str]]
    ):
        """
        Stream an AI response.
        """
        pass