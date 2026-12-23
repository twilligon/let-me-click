for (const [key, fake] of Object.entries({ isCollapsed: true, rangeCount: 0, type: "None", toString: () => "" })) {
  const { get, value } = Object.getOwnPropertyDescriptor(Selection.prototype, key);

  Object.defineProperty(Selection.prototype, key, {
    get() {
      return document.activeElement?.isContentEditable || window.event?.type == "copy" ? get?.call(this) ?? value : fake;
    }
  });
}
