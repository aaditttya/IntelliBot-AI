from app.database.message_model import Message


class MemoryService:

    MAX_MESSAGES = 12

    @staticmethod
    def build_context(
        messages: list[Message]
    ) -> list[dict[str, str]]:

        recent_messages = messages[
            -MemoryService.MAX_MESSAGES:
        ]

        return [
            {
                "role": message.role,
                "content": message.content
            }
            for message in recent_messages
        ]