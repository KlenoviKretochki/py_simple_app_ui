import { observer } from "mobx-react-lite";
import Calendar from "components/Calendar";

const App = () => {

  return (
    <main>
      <Calendar/>
    </main>
  );
};

export default observer(App);