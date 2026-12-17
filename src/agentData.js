export const agentData = {
  "agent": {
    "ticker": "QQQ",
    "lastRun": "2026-12-17T01:52:41Z",
    "mode": "live",
    "iterations": 2,
    "error": null
  },
  "latestRun": {
    "thought": "Thought: 复盘结果印证了我的谨慎：近期 7 条里 2 胜 3 负 2 过期，胜率 28.6%，且两次高信心度（55、62）的 long 都以 loss/expired 收场，说明我在逆势抄底上吃过亏；而顺势的 short 反而是唯一稳定盈利的方向。当前结构仍是空头排列（EMA20<EMA60、death cross、-DI 主导、MACD 柱负），ADX 24.8 接近趋势门槛，价格已远离均线但 RSI 39.3 未超卖，追空的性价比一般。已有 open 的 short trend 浮盈约 4%、持有 15/20 天，方向正确，无需覆盖或重复下单。本轮维持原空头跟踪，不新增建议。\n\nHOLD：维持现有 short trend 跟踪，不重复下单。理由：趋势结构仍偏空（EMA20 651 低于 EMA60 678，death cross，-DI 30.3 压过 +DI 19.3，MACD 柱 -0.571），但 ADX 24.8 仅中等、RSI 39.3 未超卖、价格已低于 EMA20 3.78%，此处追空的赔率不佳；叠加我近 7 条胜率仅 28.6%，不宜在浮盈持仓上再加信心度。等价格反弹至 EMA20 附近或 ADX 重新走强再考虑加仓或调整。",
    "action": "HOLD（观望）",
    "observation": "Agent 未提交建议，选择观望",
    "asOfDate": "2026-12-15",
    "indicators": {
      "price": 626.530029296875,
      "date": "2026-12-15",
      "ema20": 651.132194122621,
      "ema60": 677.8631898848182,
      "ma20": 647.2034973144531,
      "ma60": 693.7283345540365,
      "ema20Pct": -3.7783671346333203,
      "ema60Pct": -7.572790697878973,
      "emaCross": "death",
      "rsi": 39.27995018073748,
      "atr": 17.335544131989582,
      "atrPct": 2.766913527104909,
      "adx": 24.754053880548597,
      "plusDi": 19.337368944104536,
      "minusDi": 30.31918724394442,
      "macd": -12.319992179015571,
      "macdSignal": -11.748832961846134,
      "macdHist": -0.5711592171694377,
      "volume": 42917000.0,
      "volumeRatio": 0.8927973345681924
    },
    "trace": [
      {
        "thought": "Thought: 结构明显偏空：EMA20 在 EMA60 下方且为 death cross，价格低于 EMA20 3.78%、低于 EMA60 7.57%，-DI(30.3) 明显压过 +DI(19.3)，ADX 24.8 说明趋势仍在但强度中等偏弱，MACD 柱为负。RSI 39.3 尚未进入超卖，说明下行还有空间，但也意味着追空的位置已经不便宜。当前 open 的 short trend 已持有 15/20 天，入场 651、目标 588，现价 626 已浮盈约 4%，方向与结构一致，没有反向理由。我的近期胜率偏低（近 7 条 28.6%），不宜加码信心度，维持原空头跟踪即可，不重复下单。",
        "action": "get_recent_suggestions({'limit': 7})",
        "observation": "- short trend conf52 → open（None）\n- short trend conf50 → loss（2026-11-23）\n- short trend conf55 → win（2026-11-20）\n- short swing conf42 → win（2026-10-30）\n- long swing conf55 → loss（2026-10-15）\n- long swing conf55 → expired（2026-10-07）\n- long swing conf62 → expired（2026-08-18）"
      },
      {
        "thought": "Thought: 复盘结果印证了我的谨慎：近期 7 条里 2 胜 3 负 2 过期，胜率 28.6%，且两次高信心度（55、62）的 long 都以 loss/expired 收场，说明我在逆势抄底上吃过亏；而顺势的 short 反而是唯一稳定盈利的方向。当前结构仍是空头排列（EMA20<EMA60、death cross、-DI 主导、MACD 柱负），ADX 24.8 接近趋势门槛，价格已远离均线但 RSI 39.3 未超卖，追空的性价比一般。已有 open 的 short trend 浮盈约 4%、持有 15/20 天，方向正确，无需覆盖或重复下单。本轮维持原空头跟踪，不新增建议。\n\nHOLD：维持现有 short trend 跟踪，不重复下单。理由：趋势结构仍偏空（EMA20 651 低于 EMA60 678，death cross，-DI 30.3 压过 +DI 19.3，MACD 柱 -0.571），但 ADX 24.8 仅中等、RSI 39.3 未超卖、价格已低于 EMA20 3.78%，此处追空的赔率不佳；叠加我近 7 条胜率仅 28.6%，不宜在浮盈持仓上再加信心度。等价格反弹至 EMA20 附近或 ADX 重新走强再考虑加仓或调整。",
        "action": "HOLD（观望）",
        "observation": "Agent 未提交建议，选择观望"
      }
    ]
  },
  "currentSuggestion": {
    "id": "2040d7378576",
    "ticker": "QQQ",
    "createdAt": "2026-11-24T05:25:59Z",
    "issuedAtClose": "2026-11-23",
    "direction": "short",
    "horizon": "trend",
    "entry": 651.03,
    "stop": 692.91,
    "target": 588.22,
    "sizePct": 25.0,
    "atr": 20.9379,
    "confidence": 52,
    "reasoning": "EMA20 低于 EMA60 呈 death cross，价格双双跌破两均线，ADX31.4 且 -DI35.2 主导、MACD 柱为负，空头趋势结构完整；RSI42 偏低与近期胜率不佳故信心度压至 52。",
    "thought": "Thought: 当前结构是明确的空头排列：EMA20(672) 低于 EMA60(697.68)，death cross，价格同时跌破两条均线（-3.12% / -6.69%）。ADX=31.4 且 -DI=35.2 明显高于 +DI=19.2，说明下跌趋势有强度而非震荡。MACD 柱 -3.263 仍为负，动能向下。唯一让我犹豫的是 RSI=42.2 已接近 40 下沿，短线有一定超卖修复风险，且近 7 条胜率仅 28.6%、总体 40%，我的空头信号近期表现不稳（short trend conf50 曾亏损）。但趋势跟踪的核心是顺大方向，当前没有反转证据（价格未收复 EMA20、DI 未交叉、MACD 柱未转正），因此维持偏空，但把信心度压到中等偏低以反映近期胜率不佳，并因 ADX>25 且 EMA60 同向向下选择 trend 周期。",
    "quality": "medium",
    "qualityFlags": [
      "atr_too_wide"
    ],
    "status": "open",
    "resolvedAt": null,
    "resolvedPrice": null,
    "resolution": null,
    "daysOpen": 15,
    "maxDays": 20
  },
  "winRate": {
    "total": 7,
    "wins": 2,
    "losses": 3,
    "expired": 2,
    "decided": 5,
    "winRate": 40.0,
    "recent10": {
      "winRate": 28.6,
      "count": 7,
      "wins": 2
    },
    "byDirection": {
      "short": {
        "wins": 2,
        "losses": 2,
        "winRate": 50.0
      },
      "long": {
        "wins": 0,
        "losses": 1,
        "winRate": 0.0
      }
    },
    "byHorizon": {
      "swing": {
        "wins": 1,
        "losses": 2,
        "winRate": 33.3
      },
      "trend": {
        "wins": 1,
        "losses": 1,
        "winRate": 50.0
      }
    },
    "byConfidence": {
      "low": {
        "wins": 0,
        "losses": 0,
        "winRate": null
      },
      "mid": {
        "wins": 2,
        "losses": 3,
        "winRate": 40.0
      },
      "high": {
        "wins": 0,
        "losses": 0,
        "winRate": null
      }
    }
  },
  "history": [
    {
      "id": "2040d7378576",
      "ticker": "QQQ",
      "createdAt": "2026-11-24T05:25:59Z",
      "issuedAtClose": "2026-11-23",
      "direction": "short",
      "horizon": "trend",
      "entry": 651.03,
      "stop": 692.91,
      "target": 588.22,
      "sizePct": 25.0,
      "atr": 20.9379,
      "confidence": 52,
      "reasoning": "EMA20 低于 EMA60 呈 death cross，价格双双跌破两均线，ADX31.4 且 -DI35.2 主导、MACD 柱为负，空头趋势结构完整；RSI42 偏低与近期胜率不佳故信心度压至 52。",
      "thought": "Thought: 当前结构是明确的空头排列：EMA20(672) 低于 EMA60(697.68)，death cross，价格同时跌破两条均线（-3.12% / -6.69%）。ADX=31.4 且 -DI=35.2 明显高于 +DI=19.2，说明下跌趋势有强度而非震荡。MACD 柱 -3.263 仍为负，动能向下。唯一让我犹豫的是 RSI=42.2 已接近 40 下沿，短线有一定超卖修复风险，且近 7 条胜率仅 28.6%、总体 40%，我的空头信号近期表现不稳（short trend conf50 曾亏损）。但趋势跟踪的核心是顺大方向，当前没有反转证据（价格未收复 EMA20、DI 未交叉、MACD 柱未转正），因此维持偏空，但把信心度压到中等偏低以反映近期胜率不佳，并因 ADX>25 且 EMA60 同向向下选择 trend 周期。",
      "quality": "medium",
      "qualityFlags": [
        "atr_too_wide"
      ],
      "status": "open",
      "resolvedAt": null,
      "resolvedPrice": null,
      "resolution": null,
      "daysOpen": 15,
      "maxDays": 20
    },
    {
      "id": "dfc1587c50e4",
      "ticker": "QQQ",
      "createdAt": "2026-11-21T02:40:52Z",
      "issuedAtClose": "2026-11-20",
      "direction": "short",
      "horizon": "trend",
      "entry": 608.45,
      "stop": 646.0,
      "target": 552.13,
      "sizePct": 25.0,
      "atr": 18.7731,
      "confidence": 50,
      "reasoning": "空头排列+ADX31.6且-DI主导、MACD柱负，趋势向下；但RSI26.6超卖、放量下跌，追空需防反抽，故信心度中等偏低。",
      "thought": "Thought: 当前结构是明确的空头趋势：EMA20 在 EMA60 下方（death cross），价格跌破 EMA20 达 9.76%、跌破 EMA60 达 12.99%，ADX=31.6 且 -DI=42.3 远高于 +DI=17.3，说明下跌趋势强劲且有方向性。MACD 柱为 -4.775，动能仍向下。唯一的问题是 RSI=26.6 已进入超卖区，且量比 1.92 显示放量下跌，短期存在技术性反抽风险，追空的性价比在下降。历史样本不足，但近期两条 short 均获胜、long 均失败或过期，说明顺势做空更契合当前环境。综合看，趋势方向偏空但入场位置不佳，我倾向给一条低信心的顺势空单，周期按 ADX>=25 且 EMA60 同向定为 trend，信心度控制在 50 左右以反映超卖反抽风险。",
      "quality": "medium",
      "qualityFlags": [
        "atr_too_wide"
      ],
      "status": "loss",
      "resolvedAt": "2026-11-23",
      "resolvedPrice": 651.03,
      "resolution": "loss",
      "daysOpen": 1,
      "maxDays": 20
    },
    {
      "id": "7ca0c64c51f0",
      "ticker": "QQQ",
      "createdAt": "2026-11-03T02:59:55Z",
      "issuedAtClose": "2026-11-02",
      "direction": "short",
      "horizon": "trend",
      "entry": 681.09,
      "stop": 707.44,
      "target": 641.57,
      "sizePct": 25.0,
      "atr": 13.1747,
      "confidence": 55,
      "reasoning": "EMA20 下穿 EMA60 形成死叉、价格低于两均线 5%，ADX 28.7 且 -DI 42.1 主导、MACD 柱为负，空头趋势明确；仅因 RSI 32 接近超卖而压低信心度至 55，顺势做空。",
      "thought": "Thought: 当前结构是明确的空头趋势：EMA20 在 EMA60 下方（death cross），价格同时跌破两条均线约 5%，ADX 28.7 且 -DI 42.1 远高于 +DI 14.6，方向性很强，MACD 柱为负且量比 1.14 显示下跌有量配合。唯一顾虑是 RSI 32.1 已接近超卖区，短期存在技术性反抽风险，追空的入场位置不佳。但趋势跟踪的原则是顺势不逆势，且 ADX>=25、EMA60 向下同向，属于 trend 周期。历史样本不足且最近几条 long 全部 loss/expired、short 一胜一负，说明我在震荡反抽中容易被扫，因此信心度不宜过高，给中等偏下。方向选择 short，周期 trend，信心度 55，止损止盈由系统按 ATR 计算。",
      "quality": "medium",
      "qualityFlags": [],
      "status": "win",
      "resolvedAt": "2026-11-20",
      "resolvedPrice": 608.45,
      "resolution": "win",
      "daysOpen": 14,
      "maxDays": 20
    },
    {
      "id": "628ad5c543e2",
      "ticker": "QQQ",
      "createdAt": "2026-10-23T00:04:45Z",
      "issuedAtClose": "2026-10-22",
      "direction": "short",
      "horizon": "swing",
      "entry": 725.2,
      "stop": 747.04,
      "target": 692.45,
      "sizePct": 25.0,
      "atr": 10.9176,
      "confidence": 42,
      "reasoning": "价格失守EMA20且MACD柱转负，-DI(35.3)远超+DI(17.2)方向翻空，但ADX仅21.4趋势弱、量比0.75缩量、EMA20仍在EMA60上方，多头结构未破，故仅给低信心短空。",
      "thought": "Thought: 结构上偏空信号占优。价格跌破 EMA20（-0.94%），MACD 柱为负（-4.294）且动能走弱；更关键的是 -DI=35.3 明显高于 +DI=17.2，方向性指标已翻空，而 ADX=21.4 只是刚过 20 的弱趋势区，说明下跌尚未形成强趋势但方向明确。RSI=46.1 处于中性偏弱，未到超卖，仍有下行空间。EMA20 仍在 EMA60 上方（golden），价格也勉强站在 EMA60 之上（+0.12%），这是唯一的多头支撑，但已岌岌可危。量比 0.75 显示缩量，下跌缺乏放量确认，追空性价比一般。历史胜率样本不足，且最近四条建议三亏一平，说明当前震荡环境下我的方向判断可靠性偏低，应压低信心度。综合看：短线偏空但趋势强度不足、多头结构未完全破坏，属于方向不明朗的矛盾区，不宜重仓押注。倾向轻仓短空或直接观望。考虑到 -DI 大幅领先、MACD 转负、价格失守 EMA20，我选择给一条低信心的 swing 空单，同时明确这是弱信号。",
      "quality": "medium",
      "qualityFlags": [
        "low_confidence"
      ],
      "status": "win",
      "resolvedAt": "2026-10-30",
      "resolvedPrice": 690.49,
      "resolution": "win",
      "daysOpen": 6,
      "maxDays": 10
    },
    {
      "id": "70f81d9c84b1",
      "ticker": "QQQ",
      "createdAt": "2026-10-10T01:06:49Z",
      "issuedAtClose": "2026-10-09",
      "direction": "long",
      "horizon": "swing",
      "entry": 747.58,
      "stop": 728.63,
      "target": 776.0,
      "sizePct": 25.0,
      "atr": 9.4733,
      "confidence": 55,
      "reasoning": "EMA20>EMA60 金叉、价格站上双均线且 MACD 柱为正，RSI59 顺势不极端，偏多；但 ADX15.4 趋势强度弱，故仅给中等偏低信心、swing 周期。",
      "thought": "Thought: 当前结构偏多：EMA20 在 EMA60 上方且为 golden 交叉，价格站在两条均线之上（+1.14% / +3.44%），MACD 柱为正 1.342，RSI 59 处于顺势区间且不极端，量比 1.54 有温和放量。唯一的问题是 ADX 仅 15.4，说明趋势强度不足，属于弱趋势/震荡偏多格局，+DI 31 略高于 -DI 27.9 但差距不大，方向性并不牢固。历史样本不足且最近一条 short 已亏损，说明追空不可取；但 ADX 偏低意味着突破持续性存疑，不宜给高信心。综合看，顺势偏多但强度弱，适合以 swing 周期轻仓做多，信心度中等偏低。",
      "quality": "medium",
      "qualityFlags": [
        "choppy_adx_low"
      ],
      "status": "loss",
      "resolvedAt": "2026-10-15",
      "resolvedPrice": 728.0,
      "resolution": "loss",
      "daysOpen": 4,
      "maxDays": 10
    },
    {
      "id": "285d2149d484",
      "ticker": "QQQ",
      "createdAt": "2026-09-23T23:52:06Z",
      "issuedAtClose": "2026-09-23",
      "direction": "long",
      "horizon": "swing",
      "entry": 741.21,
      "stop": 721.27,
      "target": 771.12,
      "sizePct": 25.0,
      "atr": 9.9687,
      "confidence": 55,
      "reasoning": "EMA20>EMA60 金叉、MACD柱为正、+DI 压制 -DI，结构偏多；但 ADX 仅 13.1 趋势弱、RSI 63.5 偏热且价格偏离 EMA20 近 3%，故仅给中等偏低信心的顺势多单。",
      "thought": "Thought: 当前结构偏多：EMA20 在 EMA60 上方且为 golden 交叉，价格站上两条均线（+2.85% / +4.13%），MACD 柱为正 3.585，+DI 35.9 明显高于 -DI 21.6，方向偏多。但两个关键瑕疵：ADX 仅 13.1，说明趋势强度很弱、更像震荡而非成型趋势；RSI 63.5 已接近偏热区，且价格偏离 EMA20 近 3%，短线追多性价比不高。量比 0.80 显示上攻缺乏量能配合。历史样本不足且最近一笔 short 亏损，不宜高信心。综合看，方向偏多但趋势强度不足，属于弱趋势中的顺势回踩机会而非追高，我倾向给一个低信心的 swing 多单，等回踩 EMA20 附近更佳，但当前结构仍支持持有偏多。",
      "quality": "medium",
      "qualityFlags": [
        "choppy_adx_low"
      ],
      "status": "expired",
      "resolvedAt": "2026-10-07",
      "resolvedPrice": 757.73,
      "resolution": "expired",
      "daysOpen": 10,
      "maxDays": 10
    },
    {
      "id": "8c57694b59ec",
      "ticker": "QQQ",
      "createdAt": "2026-08-04T22:36:01Z",
      "issuedAtClose": "2026-08-04",
      "direction": "long",
      "horizon": "swing",
      "entry": 723.85,
      "stop": 691.72,
      "target": 772.05,
      "sizePct": 25.0,
      "atr": 16.067,
      "confidence": 62,
      "reasoning": "多头结构明确（golden cross、价格站上双均线、RSI健康、MACD柱为正、+DI>−DI），上次逆势做空已亏损，顺势做多；但ADX未达25且价格偏离EMA20达3.5%，动能温和，故定swing并控制信心度。",
      "thought": "Thought: 复盘确认最近一次是short swing conf65→loss，说明我在多头结构下逆势做空失败。当前指标明确偏多：golden cross、价格在双均线上方、RSI=58.1健康、MACD柱为正、+DI>−DI。虽然ADX=24.9略低于25，趋势强度一般，但方向明确向上。上次逆势做空亏损的教训应让我顺势做多。\n\n不过价格已偏离EMA20达3.5%，短期有回踩风险，且ADX未达25，所以horizon定为swing而非trend，信心度适中（上次失败也提示我要谨慎）。我提交long建议。",
      "quality": "medium",
      "qualityFlags": [],
      "status": "expired",
      "resolvedAt": "2026-08-18",
      "resolvedPrice": 717.51,
      "resolution": "expired",
      "daysOpen": 10,
      "maxDays": 10
    },
    {
      "id": "3e76a311631b",
      "ticker": "QQQ",
      "createdAt": "2026-07-27T22:34:03Z",
      "issuedAtClose": "2026-07-27",
      "direction": "short",
      "horizon": "swing",
      "entry": 682.12,
      "stop": 710.76,
      "target": 639.15,
      "sizePct": 25.0,
      "atr": 14.3217,
      "confidence": 65,
      "reasoning": "价格跌破EMA20/EMA60，RSI<40偏弱，-DI远大于+DI空头主导，MACD柱负值放大，ADX>20有弱趋势，放量下跌，短期空头结构明确，但趋势强度一般，按swing操作。",
      "thought": "Thought: 当前指标快照显示几个关键信号：价格已跌破EMA20和EMA60，且偏离幅度分别为-3.33%和-2.48%，说明空头动能较强。RSI=38.6已进入偏弱区域（<40），但尚未超卖（<30），仍有下行空间。ADX=22.3略高于20，表明有弱趋势形成，且-DI=35.9远大于+DI=14.9，空头主导。MACD柱为-3.687，负值且放大中，空头动能持续。EMA20与EMA60虽为金叉状态，但价格已跌破两条均线，金叉失效，结构转为空头排列倾向。量比1.13显示放量下跌。综合来看，短期空头趋势明确，但ADX仅22.3，趋势强度一般，适合swing周期。由于这是首次运行，暂无历史胜率参考，信心度不宜过高，但信号一致性较强，可以给出short建议。",
      "quality": "medium",
      "qualityFlags": [],
      "status": "loss",
      "resolvedAt": "2026-08-04",
      "resolvedPrice": 723.85,
      "resolution": "loss",
      "daysOpen": 6,
      "maxDays": 10
    }
  ],
  "sourceNote": "AI 研判（DeepSeek live） | 数据 yfinance QQQ 日线 | 收盘价判定结局"
};
