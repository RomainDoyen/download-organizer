/** Chrome et Firefox MV3 exposent `action` ; Firefox MV2 n’a que `browserAction`. */
export function resolveToolbarAction<T>(api: {
  action?: T;
  browserAction?: T;
}): T {
  const toolbarAction = api.action ?? api.browserAction;
  if (!toolbarAction) {
    throw new Error('API action/browserAction indisponible');
  }
  return toolbarAction;
}
