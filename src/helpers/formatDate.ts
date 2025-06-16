const formatDate = (date: Date | string) => {
  let formatted: string;

  if(date instanceof Date) {
    formatted = date.toISOString();
  } else {
    formatted = date;
  }

  formatted = formatted.split("T")[0];

  return formatted;
}

export { formatDate };