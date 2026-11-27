import { useTodo } from "../../providers/TodoProvider";
import { Content } from "./content";
import { Header } from "./header";
import { Sidebar } from "./sidebar";
import "./styles.css";

export const Layout = () => {
  const { items } = useTodo();

  return (
    <main className="app-layout">
      <Header />
      <div className="app-layout__body">
        <Sidebar items={items} />
        <Content />
      </div>
    </main>
  );
};
