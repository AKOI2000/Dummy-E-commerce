function Button({ children, visible = true, onclick }) {
  if (onclick)
    return (
      <button className={`btn-main ${visible && 'active'}`} onClick={onclick}>{children}</button>
    );

  return (
    <button className={`btn-main ${visible && 'active'}`}>{children}</button>
  );
}

export default Button;
