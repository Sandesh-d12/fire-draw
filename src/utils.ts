
export function unique_id() {
  let r_number = Math.floor(Math.random() * 100000 + 1);
  let r_letter = Math.floor(Math.random() * 25 + 64);

  return `${r_number}_${r_letter}`;
}
