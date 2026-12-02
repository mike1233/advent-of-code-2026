type Entry = [string, number];

const descending = (a: Entry, b: Entry) => b[1] - a[1];
const ascending = (a: Entry, b: Entry) => a[1] - b[1];

export const findMinAndMaxThree = (input: string[]) => {
  const frequencies = new Map<string, number>();

  for (const id of input) {
    frequencies.set(id, (frequencies.get(id) ?? 0) + 1);
  }

  const maxThree: Entry[] = [];
  const minThree: Entry[] = [];

  for (const item of frequencies) {
    insert(item, maxThree, descending);
    insert(item, minThree, ascending);
  }

  return { maxThree, minThree };
};

function insert(
  item: Entry,
  result: Entry[],
  compare: (a: Entry, b: Entry) => number,
) {
  result.push(item);
  result.sort(compare);

  if (result.length > 3) result.pop();
}

export const toTotal = (input: Entry[]) =>
  input.reduce((acc, [id]) => acc * Number(id), 1);
