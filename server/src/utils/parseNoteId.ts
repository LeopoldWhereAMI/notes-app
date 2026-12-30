const maxInt = 2_147_483_647;

function parseNoteId(id: string | undefined): number | null {
  if (!id || !/^\d+$/.test(id)) {
    return null;
  }

  const parsedId = Number(id);

  if (parsedId < 1 || parsedId > maxInt) {
    return null;
  }

  return parsedId;
}

export { parseNoteId };
