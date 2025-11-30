export const deleteCascade = <T, V>(obj: T, value: V) => {
  Object.entries(obj).forEach(([key, val]): void => {
    if (val) {
      switch (typeof val) {
        case 'object': {
          deleteCascade(val, value);
          break;
        }
        default: {
          if (val === value && key !== 'id') {
            obj[key] = null;
          }
          return;
        }
      }
    }
  });
};
