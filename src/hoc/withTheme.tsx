function withTheme<P extends object>(Component: React.ComponentType<P>) {
  function WrappedComponent(props: P) {
    return <Component {...props} />;
  }

  WrappedComponent.displayName = `WithTheme(${Component.displayName || Component.name || 'Component'})`;

  return WrappedComponent;
}

export default withTheme;