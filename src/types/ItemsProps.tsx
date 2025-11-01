interface ItemProps {
  item: string;
  id: number;
  index: number;
  remTodo: (id: number) => void;
  isCompleted: (id: number) => void;
  itemSts: boolean;
}
export default ItemProps;
