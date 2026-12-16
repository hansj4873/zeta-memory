/*
로더의 사용이유, 다른 건 정적으로 import하고 export하고 include하고 어쩌구저쩌구 아무튼 되는데
크롬이 정적 import를 지원을 안함;;
크롬에서는 일반 스크립트만 실행할 수 있음, 일반 스크립트는 정적 import가 불가능
import로 불러온 파일은 ES Module로 실행,그리고 ES Module에서는 정적 improt가 됨
-> Content.js를 동적 import로 불러온 다음 평소처럼 import하자! 라는 소리임

ES Module(ESM)은 JavaScript에서 코드를 파일 단위로 분리하고 서로 연결하기 위해 만들어진 표준 모듈 시스템

참고하셈.
아 참고하라고 ㅋㅋㅋ
*/
const contentURL = chrome.runtime.getURL("Content.js");

import(contentURL)
  .then(() => {
    console.log("Zeta Memory Module Loaded");
  })
  .catch((error) => {
    console.error("Zeta Memory Module Load Failed", error);
  });
