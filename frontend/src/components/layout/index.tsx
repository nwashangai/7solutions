import { useTodo } from "../../providers/TodoProvider";
import { Content } from "./content";
import { Header } from "./header";
import { Sidebar } from "./sidebar";
import "./styles.css";

export const Layout = () => {
  const { items, moveItemToSelected } = useTodo();

  return (
    <main className="app-layout">
      <Header />
      <div className="app-layout__body">
        <Sidebar items={items} onItemSelect={moveItemToSelected} />
        <Content />
      </div>
    </main>
  );
};
