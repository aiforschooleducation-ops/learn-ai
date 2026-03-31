const registry = new Map();

export function registerQuestionType(type, Component) {
  registry.set(type, Component);
}

export function getQuestionComponent(type) {
  return registry.get(type) ?? registry.get('placeholder');
}
