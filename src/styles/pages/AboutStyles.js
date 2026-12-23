import styled from 'styled-components';

const AboutPageWrapper = styled.div`
  margin-top: 100px;
  min-height: 70vh;
  width: 100%;

  .intro {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
    margin-bottom: 40px;

    h1 {
      font-size: 2.7rem;
      margin-bottom: 12px;
    }
    p {
      font-size: 1.1rem;
      margin-bottom: 16px;
    }
  }

  .portrait {
    flex-shrink: 0;
    border-radius: 50%;
    /* keeps the round corners while the image fades in */
    isolation: isolate;
  }

  .profiles {
    display: flex;
    flex-wrap: wrap;
    gap: 10px 24px;
    margin: 0;

    li {
      list-style-type: none;
      margin: 0;
    }
    a {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    svg {
      height: 20px;
      width: 20px;
    }
    .icon {
      transition: ${props => props.theme.transition};
      fill: ${props => props.theme.textColor};
    }
  }

  h2 {
    font-size: 1.7rem;
    margin: 40px 0 16px;
  }

  @media (min-width: 650px) {
    .intro {
      flex-direction: row;
      align-items: center;
      gap: 36px;
    }
  }
`;

export { AboutPageWrapper };
