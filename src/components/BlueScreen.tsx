const REBOOT_MESSAGE =
  "Please refresh your browser to make it work again!\n\nDon't you remember you always need to reboot your PC after seeing this screen?!"

/** The blue screen of death that takes over the whole page. Only a refresh gets rid of it. */
export function BlueScreen({ visible }: { visible: boolean }) {
  return (
    <div
      className={visible ? 'bluescreen animated zoomIn' : 'bluescreen'}
      style={{ display: visible ? 'block' : undefined }}
      onClick={() => alert(REBOOT_MESSAGE)}
    ></div>
  )
}
