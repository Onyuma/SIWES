interface BtnProps {
  title: string;
  style: string;
}
export default function Button({ title, style }: BtnProps) {
  return <button className={style}>{title}</button>;
}
