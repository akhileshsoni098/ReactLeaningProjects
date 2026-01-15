
import OrderContext from "./OrderContext";
import UserContext from "./userContext";

const AppProviders = (props) => {

// console.log(props)  // App

  return (
    <UserContext>
      <OrderContext>
        {props.children}
        </OrderContext>
    </UserContext>
  );
};

export default AppProviders;
