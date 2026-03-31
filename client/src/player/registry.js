const registry = new Map();

export function registerScreenType(type, Component) {
  registry.set(type, Component);
}

export function getScreenComponent(type) {
  return registry.get(type) ?? registry.get('placeholder');
}
