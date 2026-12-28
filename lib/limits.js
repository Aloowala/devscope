export const MIN_CHARS = 10;
export const MAX_CHARS = 5000;
export const READ_ERROR = "We could not read the message. Your text is safe. Try again.";

export function lengthError(text) {
  if (text.trim().length < MIN_CHARS) return "Paste the full message from your client.";
  if (text.length > MAX_CHARS) return "This message is too long. The limit is 5,000 characters.";
  return null;
}
