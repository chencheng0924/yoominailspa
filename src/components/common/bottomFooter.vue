<template>
  <footer id="CONTACT" class="visit">
    <div class="visit__grid">
      <img class="visit__logo" src="@/assets/img/newJpg/logo.jpg" alt="Yoomi Nail">
      <div class="visit__details">
        <h3>Location</h3>
        <p>
          <a href="https://maps.app.goo.gl/s8Hw9APBX3aEKPxo8" target="_blank" rel="noreferrer">1019 Central Park Ave, Scarsdale, NY 10583, USA</a>
        </p>
        <h3>Contact</h3>
        <p>Tel.: <a href="tel:+19145711888">+1 914-571-1888</a></p>
        <div class="visit__social">
          <a href="https://maps.app.goo.gl/s8Hw9APBX3aEKPxo8" target="_blank" rel="noreferrer" aria-label="Google">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>
          </a>
          <a href="https://www.instagram.com/yoominailspa/" target="_blank" rel="noreferrer" aria-label="Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 4.6A4.4 4.4 0 1 0 16.4 12 4.4 4.4 0 0 0 12 7.6zm6.2-.9a1.1 1.1 0 1 0 1.1 1.1 1.1 1.1 0 0 0-1.1-1.1zM12 9.2A2.8 2.8 0 1 1 9.2 12 2.8 2.8 0 0 1 12 9.2z"/></svg>
          </a>
          <a href="https://www.facebook.com/profile.php?id=61585040638225" target="_blank" rel="noreferrer" aria-label="Facebook">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 8.5V6.8c0-.7.5-1 1.2-1H17V3h-2.2C12 3 11 4.6 11 6.6v1.9H9v2.8h2V21h3.5v-9.7h2.3l.4-2.8z"/></svg>
          </a>
        </div>
      </div>
    </div>
    <div class="visit__bar">
      <p>Copyright © 2026 Yoomi Nail &amp; Spa</p>
      <p>Powered by WAG Marketing</p>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
.visit {
  background: #333333;
  color: #ffffff;
  padding: 72px 40px 0;

  h2 {
    margin: 0 0 48px;
    color: #0fa2ad;
    text-align: center;
    font-family: "Playfair Display", serif;
    font-size: 40px;
    font-weight: 700;
    letter-spacing: normal;
    line-height: 1.32;
  }

  &__grid {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 80px;
    padding-bottom: 72px;
  }

  &__logo {
    width: 222px;
    height: 173px;
    object-fit: contain;
    background: #ffffff;
  }

  h3 {
    margin: 28px 0 8px;

    &:first-child {
      margin-top: 0;
    }
    color: #ffffff;
    font-family: "Playfair Display", serif;
    font-size: 20px;
    font-weight: 700;
    letter-spacing: normal;
    line-height: 28px;
  }

  p,
  a {
    margin: 0;
    color: #ffffff;
    font-family: var(--body-font), "Montserrat", sans-serif;
    font-size: 16px;
    font-weight: 400;
    letter-spacing: normal;
    line-height: 22.4px;
    text-decoration: none;
  }

  &__social {
    display: flex;
    gap: 10px;
    margin-top: 20px;

    a {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 39px;
      height: 39px;
    }

    svg {
      width: 28px;
      height: 28px;
      fill: #ffffff;
    }
  }

  &__bar {
    margin: 0 -40px;
    min-height: 85px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    background: #e394a4;
    padding: 16px;

    p {
      color: #3b302a;
      text-align: center;
    }
  }
}

@media (max-width: 800px) {
  .visit {
    padding: 48px 20px 0;

    h2 {
      font-size: 32px;
    }

    &__grid {
      flex-direction: column;
      gap: 32px;
      text-align: center;
    }

    &__social {
      justify-content: center;
    }

    &__bar {
      margin: 0 -20px;
    }
  }
}
</style>
