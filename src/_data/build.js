export default function () {
  const d = new Date();
  return { year: d.getFullYear(), date: d.toISOString().slice(0, 10) };
}
