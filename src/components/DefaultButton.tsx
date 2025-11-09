interface Props {
  btnText: string;
}

export default function DefaultButton({ btnText = "" }: Props) {
  return <button className="default_btn">Vedi Listino</button>;
}
