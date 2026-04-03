import {
  d as k,
  B as y,
  e as W,
  r as l,
  s as x,
  z,
} from "./1.3.2-index.cbad28ea.js";
import { u as F } from "./1.3.2-useSendBet.60d096f5.js";
var C = k("sendBetStore", () => {
  const v = y(),
    [d, r] = W(),
    { sendBet: f, errorAreas: g, isSending: p } = F(v);
  let n = !1;
  const i = l(0),
    { warningModalType: c, messageType: B, isShowWarning: m } = x(z()),
    M = l(new Map()),
    a = l(new Map()),
    S = (e) => {
      var s;
      a.value.has(e) &&
        (clearTimeout((s = a.value.get(e)) == null ? void 0 : s.timeoutId),
        a.value.delete(e));
    };
  return {
    isSending: p,
    isSendBetError: d,
    sendBet: async ({
      sendData: e,
      onAfterBet: s,
      onError: u,
      gameType: o,
      tableId: t,
      roundId: h,
    }) => {
      if ((n && i.value === t) || e.length < 1) return;
      n = !0;
      const w = { tableId: t, roundId: h };
      try {
        (o && !m.value && (c.value = o),
          await f(e, o, w),
          s == null || s(),
          t && S(t),
          (c.value = null),
          (B.value = null));
      } catch (T) {
        if (T.message === "canceled") return;
        (r(!0), u == null || u(g.value));
      } finally {
        (t && (i.value = t), (n = !1));
      }
    },
    cleanupBet: S,
    toggleIsSendBetError: r,
    betMap: M,
    betMapBackup: a,
  };
});
export { C as u };
