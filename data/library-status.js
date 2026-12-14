// Library status. A worksheet shows in full only once it is reviewed and solid.
// Anything in the curriculum that has not been reviewed yet is greyed out, with its description hidden,
// until it is moved into "solid" below (after a review). Retire, don't delete: codes are never reused.
window.LK_STATUS = {
  solid: [],   // worksheet codes that have been reviewed and are solid, e.g. "J1"
  note: "Empty until the first review. Move a code here after it has been reviewed."
};
