import "./styles.css";

interface ItemButtonProps {
  name: string;
}

export const ItemButton = ({ name }: ItemButtonProps) => (
  <button className="item-button" type="button">
    <span aria-hidden="true" className="item-button__icon" />
    <span className="item-button__name">{name}</span>
  </button>
);
