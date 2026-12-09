'use strict';
window.OutliersWorldRevision = {
  mount(root, options) {
    if (!window.OutliersAtlas || !window.OutliersStory) return false;
    root.innerHTML = window.OutliersAtlas(options) + window.OutliersStory(options);
    window.OutliersAtlasBind?.(root);
    return true;
  }
};
