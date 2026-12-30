// iOS has no vibration API; toggling a native switch plays the system tick where Safari allows it.
let iosSwitch: HTMLLabelElement | undefined;
if (!('vibrate' in navigator) && matchMedia('(pointer: coarse)').matches) {
  iosSwitch = document.createElement('label');
  iosSwitch.ariaHidden = 'true';
  iosSwitch.style.display = 'none';
  iosSwitch.innerHTML = '<input type="checkbox" switch tabindex="-1">';
  document.body.append(iosSwitch);
}

export function haptic(duration: number) {
  if (iosSwitch) iosSwitch.click();
  else if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(duration);
}
