export function randomImage(): string {
    const randomNumber = Math.floor(Math.random() * 9) + 1;
    return `user-0${randomNumber}.png`;
}