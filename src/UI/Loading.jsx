import { useNavigation } from "react-router-dom";

function Loading() {
  const navigation = useNavigation();
  const isLoading = navigation.state == 'loading';
  return (
    <div className={`loader-box ${isLoading && "active"}`}>
      <div className="loader"></div>
    </div>
  );
}

export default Loading;
