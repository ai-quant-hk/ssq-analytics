window.SITE_DATA = {
 "site_title": "雙色球量化分析系統",
 "site_subtitle": "SSQ Analytics",
 "updated_at": "2027-01-01 10:19 HKT",
 "framework_version": "SSQ v2（26146 起）",
 "version_approval": {
  "approved_version": "ssq-v2",
  "effective_from": "26146",
  "approved_at": "2026-12-16T12:10:14+08:00",
  "approved_by_user_quote": "換雙色球評分版，26146 生效",
  "formula_version": "ssq-v2-scored-1",
  "generation": "engine_ssq_scored.make_sets_scored(engine_ssq.load_draws())",
  "change_scope": "generation method only: exhaustive scoring of all 1,107,568 red combinations with v1 thresholds and v1 score formulas (exact scaled arithmetic), proven global optimum quadruple, lexicographic tie-break, no randomness, no seed. Strategy thresholds, score formulas, cross-set rules, blue rules, statistics, review and governance rules unchanged.",
  "backtest_basis": {
   "window": "300 draws 2024147-2026144 expanding window; paired subset 296 (v1 failed to generate in 4)",
   "avg_total_red_hits_per_draw": {
    "v1": 4.402,
    "v2_scored": 4.318,
    "theory": 4.364,
    "paired_diff": -0.085,
    "paired_se": 0.106,
    "paired_z": -0.8
   },
   "framework_total_score_mean": {
    "v1": 77.36,
    "v2_scored": 89.36,
    "mean_diff": 12.0,
    "draws_scored_lower": 0
   },
   "generation_failures": {
    "v1": 4,
    "v2_scored": 0
   },
   "honesty": "hit-rate difference is noise; no win-probability edge claimed for either version"
  },
  "previous_version": "ssq-v1 (26143-26145; 26145 issued under v1 and reviewed under v1)",
  "known_character": "higher cross-draw repetition (same set as previous draw: A 41%, B 26%, C 38%, D 55% in backtest) and distinct reds near the 20 floor (mean 20.26 vs v1 20.53); neither affects win probability",
  "change_scope_correction": "2026-12-18 debug: red-combination total corrected 906,192 -> 1,107,568 (=C(33,6)); engine always enumerated C(33,6), picks and proofs unaffected."
 },
 "cumulative_by_version": {
  "ssq-v1": {
   "issues_reviewed": 3,
   "tickets": 12,
   "total_red_hits": 13,
   "blue_hits": 0,
   "any_prize_tickets": 0,
   "note": "26143-26145 complete; v1 closed at 26145"
  },
  "ssq-v2": {
   "issues_reviewed": 6,
   "tickets": 24,
   "total_red_hits": 27,
   "blue_hits": 2,
   "any_prize_tickets": 2,
   "note": "starts at 26146"
  }
 },
 "honesty": "雙色球每期獨立隨機開獎，頭獎機率 1/17,721,088，任何獎項機率約 6.71%。300 期回測顯示冇任何策略可靠地贏過隨機；本系統價值係紀律、結構合規同量度覆盤，唔係預測優勢。推介屬分析量度，唔係投注建議。",
 "pending_issue": "27001",
 "pending_date": "2027-01-03",
 "generation": {
  "framework_version": "ssq-v2",
  "seed_key": null,
  "seed_note": "v2 無種子：確定性全域評分生成，公式版本 ssq-v2-scored-1",
  "formula_version": "ssq-v2-scored-1",
  "generation_call": "engine_ssq_scored.make_sets_scored(engine_ssq.load_draws())",
  "based_on_latest_issue": "2026151",
  "based_on_latest_date": "2026-12-31",
  "draws_used": 3548,
  "stats": {
   "draws": 3548,
   "first": {
    "issue": "2003001",
    "date": "2003-02-23",
    "reds": [
     10,
     11,
     12,
     13,
     26,
     28
    ],
    "blue": 11
   },
   "latest": {
    "issue": "2026151",
    "date": "2026-12-31",
    "reds": [
     5,
     15,
     16,
     17,
     22,
     31
    ],
    "blue": 8
   },
   "red_chi_square_df32": 46.78,
   "blue_chi_square_df15": 8.08,
   "red_freq_top": [
    [
     14,
     699
    ],
    [
     22,
     692
    ],
    [
     26,
     685
    ],
    [
     1,
     684
    ],
    [
     17,
     679
    ],
    [
     6,
     676
    ],
    [
     18,
     673
    ],
    [
     2,
     670
    ]
   ],
   "red_freq_bottom": [
    [
     33,
     585
    ],
    [
     28,
     587
    ],
    [
     21,
     600
    ],
    [
     29,
     603
    ],
    [
     23,
     606
    ],
    [
     31,
     609
    ],
    [
     11,
     619
    ],
    [
     24,
     620
    ]
   ],
   "blue_freq_top": [
    [
     1,
     240
    ],
    [
     15,
     238
    ],
    [
     16,
     238
    ],
    [
     12,
     232
    ],
    [
     11,
     229
    ]
   ],
   "blue_freq_bottom": [
    [
     13,
     206
    ],
    [
     10,
     207
    ],
    [
     8,
     209
    ],
    [
     2,
     212
    ],
    [
     9,
     217
    ]
   ],
   "red_omission_top": [
    [
     26,
     16
    ],
    [
     8,
     12
    ],
    [
     12,
     11
    ],
    [
     20,
     10
    ],
    [
     28,
     10
    ],
    [
     1,
     9
    ],
    [
     3,
     9
    ],
    [
     21,
     8
    ],
    [
     30,
     7
    ],
    [
     14,
     6
    ]
   ],
   "blue_omission_top": [
    [
     7,
     53
    ],
    [
     16,
     43
    ],
    [
     6,
     42
    ],
    [
     4,
     32
    ],
    [
     9,
     27
    ],
    [
     15,
     20
    ],
    [
     11,
     19
    ],
    [
     5,
     15
    ]
   ],
   "red_last50_top": [
    [
     30,
     15
    ],
    [
     10,
     14
    ],
    [
     22,
     14
    ],
    [
     4,
     13
    ],
    [
     13,
     13
    ],
    [
     27,
     12
    ],
    [
     2,
     11
    ],
    [
     14,
     11
    ],
    [
     5,
     10
    ],
    [
     11,
     10
    ]
   ],
   "blue_last50_top": [
    [
     12,
     7
    ],
    [
     8,
     6
    ],
    [
     3,
     5
    ],
    [
     11,
     5
    ],
    [
     14,
     5
    ],
    [
     2,
     3
    ],
    [
     4,
     3
    ],
    [
     5,
     3
    ]
   ],
   "sum_mean": 101.0,
   "sum_median": 101.0,
   "sum_p10_p90": [
    74,
    128
   ],
   "span_mean": 24.26,
   "avg_red_omission": 4.364,
   "avg_red_last50": 9.091
  },
  "generation": {
   "seed_key": null,
   "generator": "ssq-v2-scored-deterministic (formula ssq-v2-scored-1; thresholds and scores = v1 definitions, exact scaled arithmetic)",
   "based_on_latest_issue": "2026151",
   "based_on_latest_date": "2026-12-31",
   "sets": {
    "A": {
     "reds": [
      1,
      7,
      18,
      22,
      23,
      32
     ],
     "blue": 11,
     "score": 0.2817,
     "metrics": {
      "sum": 103,
      "odd": 3,
      "zones": [
       2,
       2,
       2
      ],
      "span": 31,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 2.5,
      "overall_avg_red_omission": 4.364,
      "red_omission_top8_count": 1,
      "avg_red_last50": 8.667,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 1,
      "blue_omission": 19,
      "blue_last50": 5,
      "popularity_score": 2,
      "reds_ge_27": 1,
      "reds_gt_31": 1
     },
     "red_rank": 14,
     "strategy_alone_top": {
      "reds": [
       7,
       8,
       14,
       17,
       27,
       30
      ],
      "blue": 11,
      "score": 0.3003
     },
     "cross_set_cost": 0.0186
    },
    "B": {
     "reds": [
      1,
      8,
      12,
      20,
      26,
      28
     ],
     "blue": 7,
     "score": 34.3564,
     "metrics": {
      "sum": 95,
      "odd": 1,
      "zones": [
       2,
       2,
       2
      ],
      "span": 27,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 11.333,
      "overall_avg_red_omission": 4.364,
      "red_omission_top8_count": 6,
      "avg_red_last50": 6.5,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 0,
      "blue_omission": 53,
      "blue_last50": 0,
      "popularity_score": 3,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     },
     "red_rank": 1,
     "strategy_alone_top": {
      "reds": [
       1,
       8,
       12,
       20,
       26,
       28
      ],
      "blue": 7,
      "score": 34.3564
     },
     "cross_set_cost": 0.0
    },
    "C": {
     "reds": [
      4,
      10,
      13,
      22,
      27,
      30
     ],
     "blue": 12,
     "score": 46.4614,
     "metrics": {
      "sum": 106,
      "odd": 2,
      "zones": [
       2,
       2,
       2
      ],
      "span": 26,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 3,
      "overall_avg_red_omission": 4.364,
      "red_omission_top8_count": 0,
      "avg_red_last50": 13.5,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 6,
      "blue_omission": 2,
      "blue_last50": 7,
      "popularity_score": 1,
      "reds_ge_27": 2,
      "reds_gt_31": 0
     },
     "red_rank": 1,
     "strategy_alone_top": {
      "reds": [
       4,
       10,
       13,
       22,
       27,
       30
      ],
      "blue": 12,
      "score": 46.4614
     },
     "cross_set_cost": 0.0
    },
    "D": {
     "reds": [
      1,
      14,
      27,
      29,
      31,
      33
     ],
     "blue": 1,
     "score": 6.0225,
     "metrics": {
      "sum": 135,
      "odd": 5,
      "zones": [
       1,
       1,
       4
      ],
      "span": 32,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 3.833,
      "overall_avg_red_omission": 4.364,
      "red_omission_top8_count": 1,
      "avg_red_last50": 9.167,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 2,
      "blue_omission": 10,
      "blue_last50": 1,
      "popularity_score": 0,
      "reds_ge_27": 4,
      "reds_gt_31": 1
     },
     "red_rank": 1,
     "strategy_alone_top": {
      "reds": [
       1,
       14,
       27,
       29,
       31,
       33
      ],
      "blue": 1,
      "score": 6.0225
     },
     "cross_set_cost": 0.0
    }
   },
   "cross_set": {
    "distinct_reds": 20,
    "distinct_blues": 4,
    "pairwise_red_overlap": {
     "A-B": 1,
     "A-C": 1,
     "A-D": 1,
     "B-C": 0,
     "B-D": 1,
     "C-D": 1
    },
    "max_pairwise_red_overlap": 1,
    "total_score": 87.122,
    "optimality": "proven global optimum of total score over all threshold-passing, cross-set-compliant quadruples (branch-and-bound with valid upper bounds + lexicographic tie-break phase; blue assignment solved exactly, independent of reds by separability)",
    "total_scaled_exact": 148372244,
    "scale": 1703040
   },
   "search": {
    "method": "branch-and-bound optimum + lexicographic phase (proven global optimum)",
    "candidate_counts": {
     "A": 148748,
     "B": 49472,
     "C": 12199,
     "D": 282673
    },
    "optimal_red_total_scaled": 118558400,
    "unconstrained_top_red_total_scaled": 118590080,
    "cross_set_cost_scaled": 31680,
    "phase1": {
     "b_nodes": 2,
     "bc_nodes": 2,
     "a_iterations": 14,
     "d_scan_steps": 303,
     "greedy_total_scaled": 118546880,
     "phase1_example_ranks": [
      13,
      0,
      0,
      0
     ]
    },
    "phase2": {
     "a_checked": 6,
     "b_checked": 1,
     "c_checked": 1,
     "filtered_counts": [
      14,
      2,
      1,
      11
     ]
    },
    "search_nodes": 329
   },
   "eligible_blues": {
    "A": [
     1,
     2,
     3,
     5,
     8,
     10,
     11,
     12,
     13,
     14,
     15
    ],
    "B": [
     4,
     6,
     7,
     9,
     16
    ],
    "C": [
     3,
     8,
     11,
     12,
     14
    ],
    "D": [
     1,
     2,
     3,
     4,
     5,
     7,
     10,
     11,
     12,
     13,
     14,
     15
    ]
   }
  },
  "definition_checks": {
   "A": {
    "pass": true,
    "metrics": {
     "sum": 103,
     "odd": 3,
     "zones": [
      2,
      2,
      2
     ],
     "span": 31,
     "max_run": 2,
     "consecutive_pairs": 1,
     "avg_red_omission": 2.5,
     "overall_avg_red_omission": 4.364,
     "red_omission_top8_count": 1,
     "avg_red_last50": 8.667,
     "overall_avg_red_last50": 9.091,
     "red_last50_top10_count": 1,
     "blue_omission": 19,
     "blue_last50": 5,
     "popularity_score": 2,
     "reds_ge_27": 1,
     "reds_gt_31": 1
    }
   },
   "B": {
    "pass": true,
    "metrics": {
     "sum": 95,
     "odd": 1,
     "zones": [
      2,
      2,
      2
     ],
     "span": 27,
     "max_run": 1,
     "consecutive_pairs": 0,
     "avg_red_omission": 11.333,
     "overall_avg_red_omission": 4.364,
     "red_omission_top8_count": 6,
     "avg_red_last50": 6.5,
     "overall_avg_red_last50": 9.091,
     "red_last50_top10_count": 0,
     "blue_omission": 53,
     "blue_last50": 0,
     "popularity_score": 3,
     "reds_ge_27": 1,
     "reds_gt_31": 0
    }
   },
   "C": {
    "pass": true,
    "metrics": {
     "sum": 106,
     "odd": 2,
     "zones": [
      2,
      2,
      2
     ],
     "span": 26,
     "max_run": 1,
     "consecutive_pairs": 0,
     "avg_red_omission": 3,
     "overall_avg_red_omission": 4.364,
     "red_omission_top8_count": 0,
     "avg_red_last50": 13.5,
     "overall_avg_red_last50": 9.091,
     "red_last50_top10_count": 6,
     "blue_omission": 2,
     "blue_last50": 7,
     "popularity_score": 1,
     "reds_ge_27": 2,
     "reds_gt_31": 0
    }
   },
   "D": {
    "pass": true,
    "metrics": {
     "sum": 135,
     "odd": 5,
     "zones": [
      1,
      1,
      4
     ],
     "span": 32,
     "max_run": 1,
     "consecutive_pairs": 0,
     "avg_red_omission": 3.833,
     "overall_avg_red_omission": 4.364,
     "red_omission_top8_count": 1,
     "avg_red_last50": 9.167,
     "overall_avg_red_last50": 9.091,
     "red_last50_top10_count": 2,
     "blue_omission": 10,
     "blue_last50": 1,
     "popularity_score": 0,
     "reds_ge_27": 4,
     "reds_gt_31": 1
    }
   }
  },
  "reproducibility": {
   "method": "deterministic-rerun",
   "identical": true,
   "gen_seconds": [
    0.4,
    0.5
   ],
   "optimality": {
    "total_scaled_exact": 148372244,
    "optimal_red_total_scaled": 118558400,
    "blue_total_scaled": 29813844,
    "match": true,
    "candidate_counts": {
     "A": 148748,
     "B": 49472,
     "C": 12199,
     "D": 282673
    },
    "cross_set_cost_scaled": 31680,
    "search_nodes": 329,
    "detail": "總分等於分支定界證明嘅全球最高（total_scaled_exact = optimal_red_total_scaled + blue_total_scaled），同分字典序由phase2保證，每組strategy_pass通過"
   }
  },
  "repetition_vs_26151": {
   "A": {
    "same_as_26151": false,
    "red_overlap_with_26151_same_strategy": 4
   },
   "B": {
    "same_as_26151": false,
    "red_overlap_with_26151_same_strategy": 5
   },
   "C": {
    "same_as_26151": true,
    "red_overlap_with_26151_same_strategy": 6
   },
   "D": {
    "same_as_26151": true,
    "red_overlap_with_26151_same_strategy": 6
   }
  }
 },
 "latest_review": {
  "issue": "26151",
  "issue_full": "2026151",
  "draw_date": "2026-12-31",
  "reviewed_at": "2026-12-31T21:52:00+08:00",
  "framework_version": "ssq-v2",
  "winning_reds": [
   5,
   15,
   16,
   17,
   22,
   31
  ],
  "winning_blue": 8,
  "sources": [
   {
    "name": "500.com datachart",
    "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
    "reds": [
     5,
     15,
     16,
     17,
     22,
     31
    ],
    "blue": 8,
    "date": "2026-12-31",
    "prize_fields": "獎池/一二等獎注數金額/總投注額均為0（21:40 HKT 查核時未更新）"
   },
   {
    "name": "一定牛 ydniu.com",
    "url": "https://www.ydniu.com/open/ssq/",
    "issue": "2026151",
    "reds": [
     5,
     15,
     16,
     17,
     22,
     31
    ],
    "blue": 8,
    "date": "2026-12-31",
    "prize_fields": "只更新開獎號碼，未顯示一二等獎注數/金額、銷量、獎池"
   },
   {
    "name": "中國福利彩票 cwl.gov.cn（官方，優先）",
    "url": "https://www.cwl.gov.cn/",
    "status": "被网宿云安全平台封鎖（首頁同 https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/ 均只顯示「网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...」，等候、重載、更換瀏覽環境後仍同一封鎖頁），未能取得官方公告對照；待封鎖解除後覆核"
   }
  ],
  "sources_agree": true,
  "official_first_second_prize": "已補齊（官方渠道＋多來源一致）（2027-01-01 補核）：一等獎 11 注 × ¥6,372,475；二等獎 102 注 × ¥185,015；二等獎特別獎派送已於 26145 期結束，本期無；銷量 ¥394,209,668；獎池 ¥1,385,355,022。來源：期號/日期/紅藍號碼/銷量/一二三等獎注數經杭州福彩官方開獎列表核實（https://www.hzfucai.net/kjgg/ssq，該列表逐期連結中國福利彩票官方公告）；一二等獎單注金額同獎池確切數字由 500.com datachart 同樂彩網 17500.cn 兩個獨立來源一致提供，屬多來源一致嘅第三方數據，唔冒充官方直讀。中國福利彩票官網 cwl.gov.cn 官方公告（https://www.cwl.gov.cn/c/2026/12/31/678371.shtml）2027-01-01 再試仍被网宿云安全平台封鎖（HTTP 403），未能直讀；號碼、計分同累計不變。之後每期覆盤先試官網，封鎖就用杭州福彩官方列表＋多來源一致第三方數據補齊並標明來源，唔再留空白。",
  "results": {
   "A": {
    "reds": [
     1,
     7,
     17,
     18,
     26,
     32
    ],
    "blue": 11,
    "matched_reds": [
     17
    ],
    "red_hits": 1,
    "blue_hit": false,
    "prize": null,
    "fixed_prize_cny": 0,
    "floating_prize_cny": null
   },
   "B": {
    "reds": [
     8,
     12,
     16,
     20,
     26,
     28
    ],
    "blue": 7,
    "matched_reds": [
     16
    ],
    "red_hits": 1,
    "blue_hit": false,
    "prize": null,
    "fixed_prize_cny": 0,
    "floating_prize_cny": null
   },
   "C": {
    "reds": [
     4,
     10,
     13,
     22,
     27,
     30
    ],
    "blue": 12,
    "matched_reds": [
     22
    ],
    "red_hits": 1,
    "blue_hit": false,
    "prize": null,
    "fixed_prize_cny": 0,
    "floating_prize_cny": null
   },
   "D": {
    "reds": [
     1,
     14,
     27,
     29,
     31,
     33
    ],
    "blue": 1,
    "matched_reds": [
     31
    ],
    "red_hits": 1,
    "blue_hit": false,
    "prize": null,
    "fixed_prize_cny": 0,
    "floating_prize_cny": null
   }
  },
  "cumulative": {
   "issues_reviewed": 9,
   "tickets": 36,
   "total_red_hits": 40,
   "blue_hits": 2,
   "any_prize_tickets": 2
  },
  "theory_expectation": {
   "total_red_hits_36_tickets": 39.2724,
   "blue_hits_36_tickets": 2.25,
   "any_prize_36_tickets": 2.4156,
   "total_red_hits_4_tickets": 4.3636,
   "blue_hits_4_tickets": 0.25,
   "any_prize_4_tickets": 0.2684
  },
  "reproducibility": {
   "method": "deterministic-rerun (v2, no seed)",
   "identical": true,
   "matches_issued_26151": true,
   "gen_seconds": [
    2.7,
    0.4
   ],
   "optimality": {
    "total_scaled_exact": 148318296,
    "optimal_red_total_scaled": 117076320,
    "blue_total_scaled": 31241976,
    "match": true,
    "candidate_counts": {
     "A": 148748,
     "B": 47761,
     "C": 9594,
     "D": 282673
    },
    "cross_set_cost_scaled": 25920,
    "search_nodes": 8,
    "detail": "總分等於分支定界證明嘅全球最高（total_scaled_exact = optimal_red_total_scaled + blue_total_scaled），同分字典序由phase2保證，每組strategy_pass通過"
   }
  },
  "definition_checks": {
   "A": {
    "pass": true,
    "metrics": {
     "sum": 101,
     "odd": 3,
     "zones": [
      2,
      2,
      2
     ],
     "span": 31,
     "max_run": 2,
     "consecutive_pairs": 1,
     "avg_red_omission": 4,
     "overall_avg_red_omission": 4.091,
     "red_omission_top8_count": 2,
     "avg_red_last50": 8.333,
     "overall_avg_red_last50": 9.091,
     "red_last50_top10_count": 0,
     "blue_omission": 18,
     "blue_last50": 5,
     "popularity_score": 2,
     "reds_ge_27": 1,
     "reds_gt_31": 1
    }
   },
   "B": {
    "pass": true,
    "metrics": {
     "sum": 110,
     "odd": 0,
     "zones": [
      1,
      3,
      2
     ],
     "span": 20,
     "max_run": 1,
     "consecutive_pairs": 0,
     "avg_red_omission": 10.833,
     "overall_avg_red_omission": 4.091,
     "red_omission_top8_count": 6,
     "avg_red_last50": 6.667,
     "overall_avg_red_last50": 9.091,
     "red_last50_top10_count": 0,
     "blue_omission": 52,
     "blue_last50": 0,
     "popularity_score": 3,
     "reds_ge_27": 1,
     "reds_gt_31": 0
    }
   },
   "C": {
    "pass": true,
    "metrics": {
     "sum": 106,
     "odd": 2,
     "zones": [
      2,
      2,
      2
     ],
     "span": 26,
     "max_run": 1,
     "consecutive_pairs": 0,
     "avg_red_omission": 2.5,
     "overall_avg_red_omission": 4.091,
     "red_omission_top8_count": 0,
     "avg_red_last50": 13.333,
     "overall_avg_red_last50": 9.091,
     "red_last50_top10_count": 6,
     "blue_omission": 1,
     "blue_last50": 8,
     "popularity_score": 1,
     "reds_ge_27": 2,
     "reds_gt_31": 0
    }
   },
   "D": {
    "pass": true,
    "metrics": {
     "sum": 135,
     "odd": 5,
     "zones": [
      1,
      1,
      4
     ],
     "span": 32,
     "max_run": 1,
     "consecutive_pairs": 0,
     "avg_red_omission": 3.667,
     "overall_avg_red_omission": 4.091,
     "red_omission_top8_count": 1,
     "avg_red_last50": 9,
     "overall_avg_red_last50": 9.091,
     "red_last50_top10_count": 2,
     "blue_omission": 9,
     "blue_last50": 1,
     "popularity_score": 0,
     "reds_ge_27": 4,
     "reds_gt_31": 1
    }
   }
  },
  "sets_detail": {
   "A": {
    "score": 0.329,
    "red_rank": 8,
    "candidate_count": 148748,
    "strategy_alone_top": {
     "reds": [
      7,
      8,
      14,
      17,
      27,
      30
     ],
     "blue": 11,
     "score": 0.3442
    },
    "cross_set_cost": 0.0152,
    "metrics": {
     "sum": 101,
     "odd": 3,
     "zones": [
      2,
      2,
      2
     ],
     "span": 31,
     "max_run": 2,
     "consecutive_pairs": 1,
     "avg_red_omission": 4,
     "overall_avg_red_omission": 4.091,
     "red_omission_top8_count": 2,
     "avg_red_last50": 8.333,
     "overall_avg_red_last50": 9.091,
     "red_last50_top10_count": 0,
     "blue_omission": 18,
     "blue_last50": 5,
     "popularity_score": 2,
     "reds_ge_27": 1,
     "reds_gt_31": 1
    },
    "blue_avg_omission": 17.5,
    "blue_omission_p75": 26
   },
   "B": {
    "score": 33.6351,
    "red_rank": 1,
    "candidate_count": 47761,
    "strategy_alone_top": {
     "reds": [
      8,
      12,
      16,
      20,
      26,
      28
     ],
     "blue": 7,
     "score": 33.6351
    },
    "cross_set_cost": 0.0,
    "metrics": {
     "sum": 110,
     "odd": 0,
     "zones": [
      1,
      3,
      2
     ],
     "span": 20,
     "max_run": 1,
     "consecutive_pairs": 0,
     "avg_red_omission": 10.833,
     "overall_avg_red_omission": 4.091,
     "red_omission_top8_count": 6,
     "avg_red_last50": 6.667,
     "overall_avg_red_last50": 9.091,
     "red_last50_top10_count": 0,
     "blue_omission": 52,
     "blue_last50": 0,
     "popularity_score": 3,
     "reds_ge_27": 1,
     "reds_gt_31": 0
    },
    "blue_avg_omission": 17.5,
    "blue_omission_p75": 26
   },
   "C": {
    "score": 47.1282,
    "red_rank": 1,
    "candidate_count": 9594,
    "strategy_alone_top": {
     "reds": [
      4,
      10,
      13,
      22,
      27,
      30
     ],
     "blue": 12,
     "score": 47.1282
    },
    "cross_set_cost": 0.0,
    "metrics": {
     "sum": 106,
     "odd": 2,
     "zones": [
      2,
      2,
      2
     ],
     "span": 26,
     "max_run": 1,
     "consecutive_pairs": 0,
     "avg_red_omission": 2.5,
     "overall_avg_red_omission": 4.091,
     "red_omission_top8_count": 0,
     "avg_red_last50": 13.333,
     "overall_avg_red_last50": 9.091,
     "red_last50_top10_count": 6,
     "blue_omission": 1,
     "blue_last50": 8,
     "popularity_score": 1,
     "reds_ge_27": 2,
     "reds_gt_31": 0
    },
    "blue_avg_omission": 17.5,
    "blue_omission_p75": 26
   },
   "D": {
    "score": 6.0226,
    "red_rank": 1,
    "candidate_count": 282673,
    "strategy_alone_top": {
     "reds": [
      1,
      14,
      27,
      29,
      31,
      33
     ],
     "blue": 1,
     "score": 6.0226
    },
    "cross_set_cost": 0.0,
    "metrics": {
     "sum": 135,
     "odd": 5,
     "zones": [
      1,
      1,
      4
     ],
     "span": 32,
     "max_run": 1,
     "consecutive_pairs": 0,
     "avg_red_omission": 3.667,
     "overall_avg_red_omission": 4.091,
     "red_omission_top8_count": 1,
     "avg_red_last50": 9,
     "overall_avg_red_last50": 9.091,
     "red_last50_top10_count": 2,
     "blue_omission": 9,
     "blue_last50": 1,
     "popularity_score": 0,
     "reds_ge_27": 4,
     "reds_gt_31": 1
    },
    "blue_avg_omission": 17.5,
    "blue_omission_p75": 26
   }
  },
  "structural_inspection": {
   "definition_compliance": {
    "A": "通過：奇數3（=3）、和值101（85–120，距最近邊界16）、三區2/2/2、跨度31（≥18，+13）、連號對1（≤1）、藍球11遺漏18（≤21.5，餘量3.5）",
    "B": "通過：平均遺漏10.833（門檻6.545，精確邊際+4.288）、遺漏Top8有6個（≥2）、三區1/3/2、無三連、藍球07遺漏52（≥第75百分位26）",
    "C": "通過：平均近50 13.333（門檻11.364，精確邊際+1.970）、近50 Top10有6個（≥2）、三區2/2/2、無三連、藍球12近50有8次（≥4）",
    "D": "通過：熱門度0（≤2，餘量2）、連號對0（≤1）、≥27紅球4個、>31紅球1個、藍球01非熱門且非上期藍球03",
    "cross_set": "通過：distinct紅球21（下限20）、distinct藍球4、最大兩兩重疊1（≤1）",
    "optimality": "通過：重跑 make_sets_scored 兩次逐字相同並同已發出號碼一致；總分87.1149等於分支定界證明嘅全球最高（total_scaled_exact 148,318,296 = 紅球最優117,076,320 + 藍球最優31,241,976），同分字典序正確，每組 strategy_pass 通過，唔屬實現錯誤",
    "exact_margins": {
     "B_sum_omission": 65,
     "total_omission": 135,
     "B_margin_exact": 4.287878787878788,
     "B_margin_3dp": 4.288,
     "C_sum_last50": 80,
     "total_last50": 300,
     "C_margin_exact": 1.9696969696969697,
     "C_margin_3dp": 1.97,
     "blue_avg_omission": 17.5,
     "blue_omission_p75": 26
    }
   },
   "cumulative_vs_theory": {
    "by_version": {
     "ssq-v1": {
      "per_strategy": {
       "A": {
        "tickets": 3,
        "red_hits": 1,
        "theory_red_hits": 3.2727,
        "se_total_red": 1.5031,
        "z_red": -1.512,
        "blue_hits": 0,
        "theory_blue": 0.1875,
        "se_blue": 0.4193,
        "z_blue": -0.447,
        "any_prize": 0,
        "theory_any_prize": 0.2013,
        "se_any_prize": 0.4334,
        "z_any_prize": -0.465
       },
       "B": {
        "tickets": 3,
        "red_hits": 4,
        "theory_red_hits": 3.2727,
        "se_total_red": 1.5031,
        "z_red": 0.484,
        "blue_hits": 0,
        "theory_blue": 0.1875,
        "se_blue": 0.4193,
        "z_blue": -0.447,
        "any_prize": 0,
        "theory_any_prize": 0.2013,
        "se_any_prize": 0.4334,
        "z_any_prize": -0.465
       },
       "C": {
        "tickets": 3,
        "red_hits": 4,
        "theory_red_hits": 3.2727,
        "se_total_red": 1.5031,
        "z_red": 0.484,
        "blue_hits": 0,
        "theory_blue": 0.1875,
        "se_blue": 0.4193,
        "z_blue": -0.447,
        "any_prize": 0,
        "theory_any_prize": 0.2013,
        "se_any_prize": 0.4334,
        "z_any_prize": -0.465
       },
       "D": {
        "tickets": 3,
        "red_hits": 4,
        "theory_red_hits": 3.2727,
        "se_total_red": 1.5031,
        "z_red": 0.484,
        "blue_hits": 0,
        "theory_blue": 0.1875,
        "se_blue": 0.4193,
        "z_blue": -0.447,
        "any_prize": 0,
        "theory_any_prize": 0.2013,
        "se_any_prize": 0.4334,
        "z_any_prize": -0.465
       }
      },
      "total": {
       "tickets": 12,
       "red_hits": 13,
       "theory_red_hits": 13.0908,
       "se_red_total": 3.0061,
       "z_red": -0.03,
       "blue_hits": 0,
       "theory_blue": 0.75,
       "se_blue": 0.8385,
       "z_blue": -0.894,
       "any_prize": 0,
       "theory_any_prize": 0.8052,
       "se_any_prize": 0.8667,
       "z_any_prize": -0.929
      }
     },
     "ssq-v2": {
      "per_strategy": {
       "A": {
        "tickets": 6,
        "red_hits": 4,
        "theory_red_hits": 6.5454,
        "se_total_red": 2.1257,
        "z_red": -1.197,
        "blue_hits": 0,
        "theory_blue": 0.375,
        "se_blue": 0.5929,
        "z_blue": -0.632,
        "any_prize": 0,
        "theory_any_prize": 0.4026,
        "se_any_prize": 0.6129,
        "z_any_prize": -0.657
       },
       "B": {
        "tickets": 6,
        "red_hits": 10,
        "theory_red_hits": 6.5454,
        "se_total_red": 2.1257,
        "z_red": 1.625,
        "blue_hits": 0,
        "theory_blue": 0.375,
        "se_blue": 0.5929,
        "z_blue": -0.632,
        "any_prize": 0,
        "theory_any_prize": 0.4026,
        "se_any_prize": 0.6129,
        "z_any_prize": -0.657
       },
       "C": {
        "tickets": 6,
        "red_hits": 6,
        "theory_red_hits": 6.5454,
        "se_total_red": 2.1257,
        "z_red": -0.257,
        "blue_hits": 2,
        "theory_blue": 0.375,
        "se_blue": 0.5929,
        "z_blue": 2.741,
        "any_prize": 2,
        "theory_any_prize": 0.4026,
        "se_any_prize": 0.6129,
        "z_any_prize": 2.607
       },
       "D": {
        "tickets": 6,
        "red_hits": 7,
        "theory_red_hits": 6.5454,
        "se_total_red": 2.1257,
        "z_red": 0.214,
        "blue_hits": 0,
        "theory_blue": 0.375,
        "se_blue": 0.5929,
        "z_blue": -0.632,
        "any_prize": 0,
        "theory_any_prize": 0.4026,
        "se_any_prize": 0.6129,
        "z_any_prize": -0.657
       }
      },
      "total": {
       "tickets": 24,
       "red_hits": 27,
       "theory_red_hits": 26.1816,
       "se_red_total": 4.2513,
       "z_red": 0.193,
       "blue_hits": 2,
       "theory_blue": 1.5,
       "se_blue": 1.1859,
       "z_blue": 0.422,
       "any_prize": 2,
       "theory_any_prize": 1.6104,
       "se_any_prize": 1.2257,
       "z_any_prize": 0.318
      }
     },
     "total": {
      "per_strategy": {
       "A": {
        "tickets": 9,
        "red_hits": 5,
        "theory_red_hits": 9.8181,
        "se_total_red": 2.6034,
        "z_red": -1.851,
        "blue_hits": 0,
        "theory_blue": 0.5625,
        "se_blue": 0.7262,
        "z_blue": -0.775,
        "any_prize": 0,
        "theory_any_prize": 0.6039,
        "se_any_prize": 0.7506,
        "z_any_prize": -0.805
       },
       "B": {
        "tickets": 9,
        "red_hits": 14,
        "theory_red_hits": 9.8181,
        "se_total_red": 2.6034,
        "z_red": 1.606,
        "blue_hits": 0,
        "theory_blue": 0.5625,
        "se_blue": 0.7262,
        "z_blue": -0.775,
        "any_prize": 0,
        "theory_any_prize": 0.6039,
        "se_any_prize": 0.7506,
        "z_any_prize": -0.805
       },
       "C": {
        "tickets": 9,
        "red_hits": 10,
        "theory_red_hits": 9.8181,
        "se_total_red": 2.6034,
        "z_red": 0.07,
        "blue_hits": 2,
        "theory_blue": 0.5625,
        "se_blue": 0.7262,
        "z_blue": 1.98,
        "any_prize": 2,
        "theory_any_prize": 0.6039,
        "se_any_prize": 0.7506,
        "z_any_prize": 1.86
       },
       "D": {
        "tickets": 9,
        "red_hits": 11,
        "theory_red_hits": 9.8181,
        "se_total_red": 2.6034,
        "z_red": 0.454,
        "blue_hits": 0,
        "theory_blue": 0.5625,
        "se_blue": 0.7262,
        "z_blue": -0.775,
        "any_prize": 0,
        "theory_any_prize": 0.6039,
        "se_any_prize": 0.7506,
        "z_any_prize": -0.805
       }
      },
      "total": {
       "tickets": 36,
       "red_hits": 40,
       "theory_red_hits": 39.2724,
       "se_red_total": 5.2068,
       "z_red": 0.14,
       "blue_hits": 2,
       "theory_blue": 2.25,
       "se_blue": 1.4524,
       "z_blue": -0.172,
       "any_prize": 2,
       "theory_any_prize": 2.4156,
       "se_any_prize": 1.5012,
       "z_any_prize": -0.277
      }
     }
    },
    "method_note": "紅球標準誤以單注超幾何標準差0.8678按獨立近似合成；四組同場開獎且兩兩重疊≤1，注間相關性令實際標準誤略有偏差。v2 只有6期（24注），逐組 z 只作噪音範圍參考，單期唔觸發改方向",
    "interpretation": "本期四注紅球4對理論4.3636、藍球0對0.25、任意獎級0對0.2684。v1 累計（3期12注）：紅球13對13.0908、藍球0對0.75、任意獎級0對0.8052。v2 累計（6期24注）：紅球27對26.1816（z +0.193）、藍球2對1.5（z +0.422）、任意獎級2對1.6104（z +0.318）。總累計（v1+v2，9期36注）：紅球40對39.2724（z +0.14）、藍球2對2.25（z -0.172）、任意獎級2對2.4156（z -0.277），全部喺噪音範圍，無持續偏離證據。逐組小樣本 z（例如 C 藍球）只作噪音參考，唔觸發改方向。"
   },
   "variant_backtests": {
    "window_200_v2": {
     "from_issue": "2025103",
     "to_issue": "2026151",
     "draws": 200,
     "method": "expanding window; ssq-v2 scored generation (phase-1 proven optimum example; lex phase skipped for backtest speed); variants share one prepare per target",
     "results": {
      "v2": {
       "n_draws": 200,
       "failures": 0,
       "per_strategy": {
        "A": {
         "avg_red_hits": [
          1.125,
          0.0652
         ],
         "blue_hit_rate": [
          0.05,
          0.0154
         ],
         "any_prize_rate": [
          0.055,
          0.0161
         ]
        },
        "B": {
         "avg_red_hits": [
          1.075,
          0.0591
         ],
         "blue_hit_rate": [
          0.06,
          0.0168
         ],
         "any_prize_rate": [
          0.065,
          0.0174
         ]
        },
        "C": {
         "avg_red_hits": [
          1.195,
          0.0599
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.07,
          0.018
         ]
        },
        "D": {
         "avg_red_hits": [
          1.08,
          0.063
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.08,
          0.0192
         ]
        }
       },
       "avg_total_red_hits_per_draw": [
        4.475,
        0.1084
       ],
       "blue_hits_total": 48,
       "any_prize_total": 54,
       "avg_distinct_reds": 20.325,
       "share_distinct_eq_20": 0.73
      },
      "V22": {
       "n_draws": 200,
       "failures": 0,
       "per_strategy": {
        "A": {
         "avg_red_hits": [
          1.025,
          0.0622
         ],
         "blue_hit_rate": [
          0.05,
          0.0154
         ],
         "any_prize_rate": [
          0.05,
          0.0154
         ]
        },
        "B": {
         "avg_red_hits": [
          1.07,
          0.0594
         ],
         "blue_hit_rate": [
          0.06,
          0.0168
         ],
         "any_prize_rate": [
          0.065,
          0.0174
         ]
        },
        "C": {
         "avg_red_hits": [
          1.195,
          0.0595
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.07,
          0.018
         ]
        },
        "D": {
         "avg_red_hits": [
          1.065,
          0.06
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.075,
          0.0186
         ]
        }
       },
       "avg_total_red_hits_per_draw": [
        4.355,
        0.0869
       ],
       "blue_hits_total": 48,
       "any_prize_total": 52,
       "avg_distinct_reds": 22,
       "share_distinct_eq_20": 0.0,
       "paired_vs_v2": {
        "n_pairs": 200,
        "per_strategy": {
         "A": {
          "red_hits_diff_mean_se": [
           -0.1,
           0.0738
          ],
          "any_prize_diff_mean_se": [
           -0.005,
           0.005
          ]
         },
         "B": {
          "red_hits_diff_mean_se": [
           -0.005,
           0.0087
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "C": {
          "red_hits_diff_mean_se": [
           0,
           0.01
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "D": {
          "red_hits_diff_mean_se": [
           -0.015,
           0.0278
          ],
          "any_prize_diff_mean_se": [
           -0.005,
           0.005
          ]
         }
        },
        "total_red_hits_diff_mean_se": [
         -0.12,
         0.078
        ],
        "total_red_hits_diff_z": -1.538
       }
      },
      "VC30": {
       "n_draws": 200,
       "failures": 0,
       "per_strategy": {
        "A": {
         "avg_red_hits": [
          1.125,
          0.0652
         ],
         "blue_hit_rate": [
          0.05,
          0.0154
         ],
         "any_prize_rate": [
          0.055,
          0.0161
         ]
        },
        "B": {
         "avg_red_hits": [
          1.075,
          0.0591
         ],
         "blue_hit_rate": [
          0.06,
          0.0168
         ],
         "any_prize_rate": [
          0.065,
          0.0174
         ]
        },
        "C": {
         "avg_red_hits": [
          1.195,
          0.0599
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.07,
          0.018
         ]
        },
        "D": {
         "avg_red_hits": [
          1.08,
          0.063
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.08,
          0.0192
         ]
        }
       },
       "avg_total_red_hits_per_draw": [
        4.475,
        0.1084
       ],
       "blue_hits_total": 48,
       "any_prize_total": 54,
       "avg_distinct_reds": 20.325,
       "share_distinct_eq_20": 0.73,
       "paired_vs_v2": {
        "n_pairs": 200,
        "per_strategy": {
         "A": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "B": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "C": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "D": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         }
        },
        "total_red_hits_diff_mean_se": [
         0,
         0.0
        ],
        "total_red_hits_diff_z": null
       }
      },
      "VB18": {
       "n_draws": 200,
       "failures": 0,
       "per_strategy": {
        "A": {
         "avg_red_hits": [
          1.125,
          0.0652
         ],
         "blue_hit_rate": [
          0.05,
          0.0154
         ],
         "any_prize_rate": [
          0.055,
          0.0161
         ]
        },
        "B": {
         "avg_red_hits": [
          1.075,
          0.0591
         ],
         "blue_hit_rate": [
          0.06,
          0.0168
         ],
         "any_prize_rate": [
          0.065,
          0.0174
         ]
        },
        "C": {
         "avg_red_hits": [
          1.195,
          0.0599
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.07,
          0.018
         ]
        },
        "D": {
         "avg_red_hits": [
          1.08,
          0.063
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.08,
          0.0192
         ]
        }
       },
       "avg_total_red_hits_per_draw": [
        4.475,
        0.1084
       ],
       "blue_hits_total": 48,
       "any_prize_total": 54,
       "avg_distinct_reds": 20.325,
       "share_distinct_eq_20": 0.73,
       "paired_vs_v2": {
        "n_pairs": 200,
        "per_strategy": {
         "A": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "B": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "C": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "D": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         }
        },
        "total_red_hits_diff_mean_se": [
         0,
         0.0
        ],
        "total_red_hits_diff_z": null
       }
      },
      "VD1": {
       "n_draws": 200,
       "failures": 0,
       "per_strategy": {
        "A": {
         "avg_red_hits": [
          1.125,
          0.0652
         ],
         "blue_hit_rate": [
          0.05,
          0.0154
         ],
         "any_prize_rate": [
          0.055,
          0.0161
         ]
        },
        "B": {
         "avg_red_hits": [
          1.075,
          0.0591
         ],
         "blue_hit_rate": [
          0.06,
          0.0168
         ],
         "any_prize_rate": [
          0.065,
          0.0174
         ]
        },
        "C": {
         "avg_red_hits": [
          1.195,
          0.0599
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.07,
          0.018
         ]
        },
        "D": {
         "avg_red_hits": [
          1.08,
          0.063
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.08,
          0.0192
         ]
        }
       },
       "avg_total_red_hits_per_draw": [
        4.475,
        0.1084
       ],
       "blue_hits_total": 48,
       "any_prize_total": 54,
       "avg_distinct_reds": 20.325,
       "share_distinct_eq_20": 0.73,
       "paired_vs_v2": {
        "n_pairs": 200,
        "per_strategy": {
         "A": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "B": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "C": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "D": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         }
        },
        "total_red_hits_diff_mean_se": [
         0,
         0.0
        ],
        "total_red_hits_diff_z": null
       }
      },
      "VBLUE": {
       "n_draws": 200,
       "failures": 0,
       "per_strategy": {
        "A": {
         "avg_red_hits": [
          1.125,
          0.0652
         ],
         "blue_hit_rate": [
          0.05,
          0.0154
         ],
         "any_prize_rate": [
          0.055,
          0.0161
         ]
        },
        "B": {
         "avg_red_hits": [
          1.075,
          0.0591
         ],
         "blue_hit_rate": [
          0.06,
          0.0168
         ],
         "any_prize_rate": [
          0.065,
          0.0174
         ]
        },
        "C": {
         "avg_red_hits": [
          1.195,
          0.0599
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.07,
          0.018
         ]
        },
        "D": {
         "avg_red_hits": [
          1.08,
          0.063
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.08,
          0.0192
         ]
        }
       },
       "avg_total_red_hits_per_draw": [
        4.475,
        0.1084
       ],
       "blue_hits_total": 48,
       "any_prize_total": 54,
       "avg_distinct_reds": 20.325,
       "share_distinct_eq_20": 0.73,
       "paired_vs_v2": {
        "n_pairs": 200,
        "per_strategy": {
         "A": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "B": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "C": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "D": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         }
        },
        "total_red_hits_diff_mean_se": [
         0,
         0.0
        ],
        "total_red_hits_diff_z": null
       }
      },
      "VDISP": {
       "n_draws": 200,
       "failures": 0,
       "per_strategy": {
        "A": {
         "avg_red_hits": [
          1.09,
          0.0597
         ],
         "blue_hit_rate": [
          0.05,
          0.0154
         ],
         "any_prize_rate": [
          0.055,
          0.0161
         ]
        },
        "B": {
         "avg_red_hits": [
          1.07,
          0.0581
         ],
         "blue_hit_rate": [
          0.06,
          0.0168
         ],
         "any_prize_rate": [
          0.065,
          0.0174
         ]
        },
        "C": {
         "avg_red_hits": [
          1.19,
          0.0589
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.07,
          0.018
         ]
        },
        "D": {
         "avg_red_hits": [
          1.095,
          0.0623
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.075,
          0.0186
         ]
        }
       },
       "avg_total_red_hits_per_draw": [
        4.445,
        0.1043
       ],
       "blue_hits_total": 48,
       "any_prize_total": 53,
       "avg_distinct_reds": 20.355,
       "share_distinct_eq_20": 0.705,
       "paired_vs_v2": {
        "n_pairs": 200,
        "per_strategy": {
         "A": {
          "red_hits_diff_mean_se": [
           -0.035,
           0.0449
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "B": {
          "red_hits_diff_mean_se": [
           -0.005,
           0.0194
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "C": {
          "red_hits_diff_mean_se": [
           -0.005,
           0.0229
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "D": {
          "red_hits_diff_mean_se": [
           0.015,
           0.0287
          ],
          "any_prize_diff_mean_se": [
           -0.005,
           0.005
          ]
         }
        },
        "total_red_hits_diff_mean_se": [
         -0.03,
         0.06
        ],
        "total_red_hits_diff_z": -0.5
       }
      }
     },
     "v2_repetition": {
      "pairs": 199,
      "same_set_as_prev": {
       "A": 0.407,
       "B": 0.2462,
       "C": 0.4171,
       "D": 0.5729
      }
     },
     "multiple_testing": {
      "n_variants": 7,
      "required_z": 2.690109527158866,
      "best_variant_z": 0,
      "best_verdict": {
       "z": 0.0,
       "n_variants": 7,
       "required_z": 2.69,
       "p_value": 1.0,
       "adjusted_p": 1.0,
       "passes_corrected_bar": false,
       "passes_naive_bar": false
      },
      "per_variant_verdicts": {
       "V22": {
        "z": -1.538,
        "n_variants": 7,
        "required_z": 2.69,
        "p_value": 0.12404861478300333,
        "adjusted_p": 0.6043054886385677,
        "passes_corrected_bar": false,
        "passes_naive_bar": false
       },
       "VC30": {
        "z": 0.0,
        "n_variants": 7,
        "required_z": 2.69,
        "p_value": 1.0,
        "adjusted_p": 1.0,
        "passes_corrected_bar": false,
        "passes_naive_bar": false
       },
       "VB18": {
        "z": 0.0,
        "n_variants": 7,
        "required_z": 2.69,
        "p_value": 1.0,
        "adjusted_p": 1.0,
        "passes_corrected_bar": false,
        "passes_naive_bar": false
       },
       "VD1": {
        "z": 0.0,
        "n_variants": 7,
        "required_z": 2.69,
        "p_value": 1.0,
        "adjusted_p": 1.0,
        "passes_corrected_bar": false,
        "passes_naive_bar": false
       },
       "VBLUE": {
        "z": 0.0,
        "n_variants": 7,
        "required_z": 2.69,
        "p_value": 1.0,
        "adjusted_p": 1.0,
        "passes_corrected_bar": false,
        "passes_naive_bar": false
       },
       "VDISP": {
        "z": -0.5,
        "n_variants": 7,
        "required_z": 2.69,
        "p_value": 0.6170750774519738,
        "adjusted_p": 0.9987927549529246,
        "passes_corrected_bar": false,
        "passes_naive_bar": false
       }
      },
      "note": "N=7（現行 v2 + 6 個變體 V22/VC30/VB18/VD1/VBLUE/VDISP）；改善要算超出噪音，配對 z 必須 ≥ max(2, Bonferroni(7))=2.690109527158866。配對紅球總差：V22 -0.120±0.078（z -1.538）；VC30 +0.000±0.000（z +0.000）；VB18 +0.000±0.000（z +0.000）；VD1 +0.000±0.000（z +0.000）；VBLUE +0.000±0.000（z +0.000）；VDISP -0.030±0.060（z -0.500）。最佳變體原始 z +0.000，未超出噪音（已計多重測試修正）。"
     },
     "interpretation": "v2 現行200期：每期四注紅球4.475（SE 0.1084，理論4.3636）、藍球合計48（理論50.0）、任意獎級合計54（理論53.7）、distinct平均20.325（=20佔73%）。六個變體均無超出噪音嘅改善（已計多重測試修正），唔包裝成優化。v2 相鄰期重複率屬已知性格，distinct 貼近下限20 屬預期，記錄供深檢視。"
    }
   },
   "data_integrity": {
    "draws": 3548,
    "latest_issue": "2026151",
    "red_chi_square_df32": 46.78,
    "blue_chi_square_df15": 8.08,
    "sources_agree": true,
    "note": "兩個第三方來源對期號/日期/號碼完全一致；官方 cwl.gov.cn 仍被网宿云封鎖，2026143/2026145/2026146/2026147/2026148/2026149/2026150/2026151 一二等獎注數/金額、銷量、獎池官方數字未核實（2026144 已官方核實，唔再試；本期無獎級，計分唔受影響）；第三方數字已記錄於各自覆盤，唔冒充官方。玩法/獎級規則未見變化；派獎只適用單票≥¥20，紙上每注¥2唔合資格，計分按基本獎級。"
   },
   "alternative_directions": "檢視過 distinct≥22、C 門檻1.30、B 遺漏門檻1.8、D 熱門度≤1、C 藍球近50≥5、跨期分散六個方向：回測均未顯示超出噪音改善（已計多重測試修正）。任何替代方向只影響結構紀律/分獎風險/覆蓋分散，唔提高中獎概率；證據未達門檻，唔提出換方向。"
  },
  "structural_conclusion": "四組全部通過 ssq-v2 定義並證明為全球最高分（distinct 21；B 精確邊際+4.288、C +1.970）；v2 累計紅球27對理論26.1816（z +0.193），總累計40對39.2724（z +0.14），喺噪音範圍；200期六變體配對回測（N=7，修正門檻 z≥2.690109527158866，最佳原始 z +0.000）無超出噪音改善。無需改方向。",
  "direction_change": "none",
  "prize_verification_2027_01_01": {
   "verified_at": "2027-01-01T10:25:00+08:00",
   "level": "已補齊（官方渠道＋多來源一致）",
   "draw_date": "2026-12-31",
   "reds": [
    5,
    15,
    16,
    17,
    22,
    31
   ],
   "blue": 8,
   "sales_cny": 394209668,
   "pool_cny": 1385355022,
   "first_prize": {
    "count": 11,
    "amount_cny": 6372475
   },
   "second_prize": {
    "count": 102,
    "amount_cny": 185015
   },
   "second_prize_special": null,
   "official_announcement_url": "https://www.cwl.gov.cn/c/2026/12/31/678371.shtml",
   "official_announcement_direct_read": false,
   "official_announcement_block": "cwl.gov.cn 2027-01-01 再試仍 HTTP 403（网宿云安全平台封鎖）",
   "sources": [
    {
     "name": "杭州福彩官方開獎列表",
     "url": "https://www.hzfucai.net/kjgg/ssq",
     "covers": "期號/日期/紅藍號碼/銷量/一二三等獎注數，逐期連結 cwl.gov.cn 官方公告"
    },
    {
     "name": "500.com datachart",
     "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
     "covers": "獎池/一二等獎注數金額/銷量（第三方）"
    },
    {
     "name": "樂彩網 17500.cn",
     "url": "https://www.17500.cn/kj/detail-ssq-202626151.html",
     "covers": "投注總額/獎池/各獎級注數金額（第三方）"
    }
   ],
   "scoring_changed": false,
   "cumulative_changed": false
  },
  "official_recheck_2027_01_01": {
   "checked_at": "2027-01-01T10:25:00+08:00",
   "official_status": "cwl_blocked_403_filled_via_official_channels_and_multi_source",
   "note": "按用戶 2027-01-01 要求：官方封鎖就聯網搜尋其他可靠來源補齊，標明來源同核實程度，唔留空白。詳見 prize_verification_2027_01_01。",
   "scoring_changed": false,
   "cumulative_changed": false
  }
 },
 "reviews": [
  {
   "issue": "26143",
   "issue_full": "2026143",
   "draw_date": "2026-12-13",
   "reviewed_at": "2026-12-13T21:51:00+08:00",
   "winning_reds": [
    7,
    15,
    17,
    21,
    27,
    30
   ],
   "winning_blue": 14,
   "sources": [
    {
     "name": "500.com datachart",
     "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
     "reds": [
      7,
      15,
      17,
      21,
      27,
      30
     ],
     "blue": 14,
     "date": "2026-12-13",
     "prize_fields": "0（未更新）"
    },
    {
     "name": "新浪彩票",
     "url": "https://sports.sina.com.cn/lotto/ssq/index.shtml",
     "issue": "2026143",
     "reds": [
      7,
      15,
      17,
      21,
      27,
      30
     ],
     "blue": 14,
     "date": "2026-12-13",
     "prize_fields": "奖金核算中／暂无数据"
    },
    {
     "name": "500彩票网",
     "url": "https://m.500.com/info/kaijiang/ssq/",
     "issue": "26143",
     "reds": [
      7,
      15,
      17,
      21,
      27,
      30
     ],
     "blue": 14,
     "date": "2026-12-13",
     "prize_fields": "奖金信息稍后更新"
    },
    {
     "name": "中國福利彩票 cwl.gov.cn（官方，優先）",
     "url": "https://www.cwl.gov.cn/",
     "status": "被网宿云安全平台阻擋（IP封鎖），未能取得官方公告對照；搜尋未找到已索引的2026143官方公告頁"
    }
   ],
   "sources_agree": true,
   "official_first_second_prize": "已補齊（官方渠道＋多來源一致）（2027-01-01 補核）：一等獎 7 注 × ¥8,309,356；二等獎 140 注 × ¥206,834；二等獎特別獎 93 注 × ¥215,053；銷量 ¥420,943,814；獎池 ¥1,264,834,671。來源：期號/日期/紅藍號碼/銷量/一二三等獎注數經杭州福彩官方開獎列表核實（https://www.hzfucai.net/kjgg/ssq，該列表逐期連結中國福利彩票官方公告）；一二等獎單注金額同獎池確切數字由 500.com datachart 同樂彩網 17500.cn 兩個獨立來源一致提供，屬多來源一致嘅第三方數據，唔冒充官方直讀。中國福利彩票官網 cwl.gov.cn 官方公告（https://www.cwl.gov.cn/c/2026/12/13/676149.shtml）2027-01-01 再試仍被网宿云安全平台封鎖（HTTP 403），未能直讀；號碼、計分同累計不變。之後每期覆盤先試官網，封鎖就用杭州福彩官方列表＋多來源一致第三方數據補齊並標明來源，唔再留空白。",
   "results": {
    "A": {
     "reds": [
      1,
      8,
      19,
      20,
      24,
      29
     ],
     "blue": 15,
     "matched_reds": [],
     "red_hits": 0,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "B": {
     "reds": [
      6,
      11,
      13,
      25,
      26,
      31
     ],
     "blue": 16,
     "matched_reds": [],
     "red_hits": 0,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "C": {
     "reds": [
      4,
      10,
      15,
      22,
      26,
      30
     ],
     "blue": 3,
     "matched_reds": [
      15,
      30
     ],
     "red_hits": 2,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "D": {
     "reds": [
      2,
      14,
      23,
      27,
      30,
      33
     ],
     "blue": 7,
     "matched_reds": [
      27,
      30
     ],
     "red_hits": 2,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    }
   },
   "cumulative": {
    "issues_reviewed": 1,
    "tickets": 4,
    "total_red_hits": 4,
    "blue_hits": 0,
    "any_prize_tickets": 0
   },
   "theory_expectation": {
    "total_red_hits_4_tickets": 4.3636,
    "blue_hits_4_tickets": 0.25,
    "any_prize_4_tickets": 0.268
   },
   "reproducibility": {
    "seed_key": "26143",
    "based_on_latest_issue": "2026142",
    "match": true,
    "cross_set": {
     "distinct_reds": 22,
     "distinct_blues": 4,
     "pairwise_red_overlap": {
      "A-B": 0,
      "A-C": 0,
      "A-D": 0,
      "B-C": 1,
      "B-D": 0,
      "C-D": 1
     },
     "max_pairwise_red_overlap": 1,
     "total_score": 69.8716
    }
   },
   "definition_checks": {
    "A": {
     "pass": true,
     "metrics": {
      "sum": 101,
      "odd": 3,
      "zones": [
       2,
       2,
       2
      ],
      "span": 28,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 2.833,
      "overall_avg_red_omission": 3.636,
      "red_omission_top8_count": 0,
      "avg_red_last50": 8.333,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 2,
      "blue_omission": 11,
      "blue_last50": 2,
      "popularity_score": 3,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     }
    },
    "B": {
     "pass": true,
     "metrics": {
      "sum": 112,
      "odd": 4,
      "zones": [
       2,
       1,
       3
      ],
      "span": 25,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 8.167,
      "overall_avg_red_omission": 3.636,
      "red_omission_top8_count": 5,
      "avg_red_last50": 10,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 2,
      "blue_omission": 34,
      "blue_last50": 2,
      "popularity_score": 3,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     }
    },
    "C": {
     "pass": true,
     "metrics": {
      "sum": 107,
      "odd": 1,
      "zones": [
       2,
       2,
       2
      ],
      "span": 26,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 3.667,
      "overall_avg_red_omission": 3.636,
      "red_omission_top8_count": 3,
      "avg_red_last50": 12.5,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 5,
      "blue_omission": 3,
      "blue_last50": 4,
      "popularity_score": 1,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     }
    },
    "D": {
     "pass": true,
     "metrics": {
      "sum": 129,
      "odd": 3,
      "zones": [
       1,
       1,
       4
      ],
      "span": 31,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 3.5,
      "overall_avg_red_omission": 3.636,
      "red_omission_top8_count": 1,
      "avg_red_last50": 9.333,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 2,
      "blue_omission": 44,
      "blue_last50": 1,
      "popularity_score": 0,
      "reds_ge_27": 3,
      "reds_gt_31": 1
     }
    }
   },
   "structural_conclusion": "四組全部通過v1門檻，跨組約束通過（distinct紅球22、distinct藍球4、最大兩兩重疊1）；生成器無違反定義。單期結果不觸發改方向：無需改方向。單期樣本（4注）不足以判斷任何優勢或劣勢。",
   "direction_change": "none",
   "official_recheck_2026_12_24": {
    "checked_at": "2026-12-24T21:46:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，26149 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2026_12_27": {
    "checked_at": "2026-12-27T21:42:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，26150 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2026_12_29": {
    "checked_at": "2026-12-29T21:42:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，26151 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2026_12_31": {
    "checked_at": "2026-12-31T21:43:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，27001 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "prize_verification_2027_01_01": {
    "verified_at": "2027-01-01T10:25:00+08:00",
    "level": "已補齊（官方渠道＋多來源一致）",
    "draw_date": "2026-12-13",
    "reds": [
     7,
     15,
     17,
     21,
     27,
     30
    ],
    "blue": 14,
    "sales_cny": 420943814,
    "pool_cny": 1264834671,
    "first_prize": {
     "count": 7,
     "amount_cny": 8309356
    },
    "second_prize": {
     "count": 140,
     "amount_cny": 206834
    },
    "second_prize_special": {
     "count": 93,
     "amount_cny": 215053
    },
    "official_announcement_url": "https://www.cwl.gov.cn/c/2026/12/13/676149.shtml",
    "official_announcement_direct_read": false,
    "official_announcement_block": "cwl.gov.cn 2027-01-01 再試仍 HTTP 403（网宿云安全平台封鎖）",
    "sources": [
     {
      "name": "杭州福彩官方開獎列表",
      "url": "https://www.hzfucai.net/kjgg/ssq",
      "covers": "期號/日期/紅藍號碼/銷量/一二三等獎注數，逐期連結 cwl.gov.cn 官方公告"
     },
     {
      "name": "500.com datachart",
      "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
      "covers": "獎池/一二等獎注數金額/銷量（第三方）"
     },
     {
      "name": "樂彩網 17500.cn",
      "url": "https://www.17500.cn/kj/detail-ssq-202626143.html",
      "covers": "投注總額/獎池/各獎級注數金額（第三方）"
     }
    ],
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2027_01_01": {
    "checked_at": "2027-01-01T10:25:00+08:00",
    "official_status": "cwl_blocked_403_filled_via_official_channels_and_multi_source",
    "note": "按用戶 2027-01-01 要求：官方封鎖就聯網搜尋其他可靠來源補齊，標明來源同核實程度，唔留空白。詳見 prize_verification_2027_01_01。",
    "scoring_changed": false,
    "cumulative_changed": false
   }
  },
  {
   "issue": "26144",
   "issue_full": "2026144",
   "draw_date": "2026-12-15",
   "reviewed_at": "2026-12-15T23:10:56+08:00",
   "winning_reds": [
    10,
    13,
    27,
    30,
    31,
    32
   ],
   "winning_blue": 8,
   "sources": [
    {
     "name": "500.com datachart",
     "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
     "reds": [
      10,
      13,
      27,
      30,
      31,
      32
     ],
     "blue": 8,
     "date": "2026-12-15",
     "prize_fields": "0（21:40 HKT 擷取時未更新）"
    },
    {
     "name": "新浪彩票",
     "url": "https://lottery.sina.com.cn/kaijiang/detail.shtml?game=101",
     "issue": "2026144",
     "reds": [
      10,
      13,
      27,
      30,
      31,
      32
     ],
     "blue": 8,
     "date": "2026-12-15",
     "sales_cny": 392317168,
     "pool_cny": 1316200893,
     "prizes": {
      "一等奖": [
       3,
       10000000
      ],
      "二等奖": [
       60,
       452034
      ],
      "二等奖特别奖": [
       29,
       689655
      ],
      "三等奖": [
       881,
       3000
      ],
      "四等奖": [
       54364,
       200
      ],
      "五等奖": [
       1137827,
       10
      ],
      "六等奖": [
       11770609,
       5
      ],
      "六等奖翻番奖": [
       6852664,
       5
      ]
     }
    },
    {
     "name": "牛彩网 cz89.com",
     "url": "https://www.cz89.com/kaijiang/ssq",
     "issue": "2026144",
     "reds": [
      10,
      13,
      27,
      30,
      31,
      32
     ],
     "blue": 8,
     "date": "2026-12-15",
     "prizes": {
      "一等奖": [
       3,
       10000000
      ],
      "二等奖": [
       60,
       452034
      ],
      "三等奖": [
       881,
       3000
      ],
      "四等奖": [
       54364,
       200
      ],
      "五等奖": [
       1137827,
       10
      ],
      "六等奖": [
       11770609,
       5
      ]
     }
    },
    {
     "name": "彩经趋势 caijingqushi.com",
     "url": "https://www.caijingqushi.com/kaijiang/ssq/2026144.html",
     "issue": "2026144",
     "reds": [
      10,
      13,
      27,
      30,
      31,
      32
     ],
     "blue": 8,
     "date": "2026-12-15",
     "prizes": {
      "一等奖": [
       3,
       10000000
      ],
      "二等奖": [
       60,
       452034
      ],
      "三等奖": [
       881,
       3000
      ],
      "四等奖": [
       54364,
       500
      ],
      "五等奖": [
       1137827,
       30
      ],
      "六等奖": [
       11770609,
       5
      ],
      "福运奖": [
       null,
       5
      ]
     },
     "note": "四等/五等單注金額呈現為500/30（派獎合計呈現），注數同其餘來源一致"
    },
    {
     "name": "中國福利彩票 cwl.gov.cn（官方，優先）",
     "url": "https://www.cwl.gov.cn/c/2026/12/15/676363.shtml",
     "status": "被网宿云安全平台阻擋（多次重載、更換瀏覽環境後仍封鎖），未能取得官方公告對照；公告頁存在，待封鎖解除後覆核"
    }
   ],
   "sources_agree": true,
   "official_first_second_prize": {
    "status": "official_verified",
    "verified_at": "2026-12-16T09:21:52+08:00",
    "source": "中國福利彩票官方公告 https://www.cwl.gov.cn/html5/c/2026/12/15/676363.shtml",
    "reds": [
     10,
     13,
     27,
     30,
     31,
     32
    ],
    "blue": 8,
    "first_prize": {
     "count": 3,
     "amount_cny": 10000000
    },
    "second_prize": {
     "count": 60,
     "amount_cny": 452034
    },
    "second_prize_special": {
     "count": 29,
     "amount_cny": 689655
    },
    "note": "覆盤當晚官方站被 CDN 安全封鎖，2026-12-16 上午覆核成功，官方數字與三個來源一致，計分無需更改"
   },
   "results": {
    "A": {
     "reds": [
      2,
      8,
      19,
      22,
      23,
      27
     ],
     "blue": 15,
     "matched_reds": [
      27
     ],
     "red_hits": 1,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "B": {
     "reds": [
      4,
      6,
      9,
      13,
      17,
      25
     ],
     "blue": 7,
     "matched_reds": [
      13
     ],
     "red_hits": 1,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "C": {
     "reds": [
      5,
      7,
      14,
      16,
      22,
      30
     ],
     "blue": 12,
     "matched_reds": [
      30
     ],
     "red_hits": 1,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "D": {
     "reds": [
      14,
      17,
      27,
      29,
      31,
      33
     ],
     "blue": 13,
     "matched_reds": [
      27,
      31
     ],
     "red_hits": 2,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    }
   },
   "cumulative": {
    "issues_reviewed": 2,
    "tickets": 8,
    "total_red_hits": 9,
    "blue_hits": 0,
    "any_prize_tickets": 0
   },
   "theory_expectation": {
    "total_red_hits_8_tickets": 8.7273,
    "blue_hits_8_tickets": 0.5,
    "any_prize_8_tickets": 0.5368,
    "total_red_hits_4_tickets": 4.3636,
    "blue_hits_4_tickets": 0.25,
    "any_prize_4_tickets": 0.2684
   },
   "reproducibility": {
    "seed_key": "26144",
    "based_on_latest_issue": "2026143",
    "match": true,
    "cross_set": {
     "distinct_reds": 20,
     "distinct_blues": 4,
     "pairwise_red_overlap": {
      "A-B": 0,
      "A-C": 1,
      "A-D": 1,
      "B-C": 0,
      "B-D": 1,
      "C-D": 1
     },
     "max_pairwise_red_overlap": 1,
     "total_score": 69.9544
    }
   },
   "definition_checks": {
    "A": {
     "pass": true,
     "metrics": {
      "sum": 101,
      "odd": 3,
      "zones": [
       2,
       2,
       2
      ],
      "span": 25,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 3,
      "overall_avg_red_omission": 3.848,
      "red_omission_top8_count": 0,
      "avg_red_last50": 8,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 1,
      "blue_omission": 12,
      "blue_last50": 2,
      "popularity_score": 3,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     }
    },
    "B": {
     "pass": true,
     "metrics": {
      "sum": 74,
      "odd": 4,
      "zones": [
       3,
       2,
       1
      ],
      "span": 21,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 7.167,
      "overall_avg_red_omission": 3.848,
      "red_omission_top8_count": 4,
      "avg_red_last50": 10.167,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 3,
      "blue_omission": 45,
      "blue_last50": 1,
      "popularity_score": 3,
      "reds_ge_27": 0,
      "reds_gt_31": 0
     }
    },
    "C": {
     "pass": true,
     "metrics": {
      "sum": 94,
      "odd": 2,
      "zones": [
       2,
       3,
       1
      ],
      "span": 25,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 1.833,
      "overall_avg_red_omission": 3.848,
      "red_omission_top8_count": 0,
      "avg_red_last50": 11.667,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 5,
      "blue_omission": 6,
      "blue_last50": 6,
      "popularity_score": 1,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     }
    },
    "D": {
     "pass": true,
     "metrics": {
      "sum": 151,
      "odd": 5,
      "zones": [
       0,
       2,
       4
      ],
      "span": 19,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 4.167,
      "overall_avg_red_omission": 3.848,
      "red_omission_top8_count": 2,
      "avg_red_last50": 8.833,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 1,
      "blue_omission": 10,
      "blue_last50": 1,
      "popularity_score": 0,
      "reds_ge_27": 4,
      "reds_gt_31": 1
     }
    }
   },
   "structural_inspection": {
    "definition_compliance": {
     "A": "通過：奇數3（=3）、和值101（85–120，距最近邊界16）、三區2/2/2、跨度25（≥18，+7）、連號對1（≤1）、藍球15遺漏12（≤17.625，餘量5.625）",
     "B": "通過：平均遺漏7.167（門檻6.158，+1.010）、遺漏Top8有4個（≥2）、三區3/2/1、無三連、藍球07遺漏45（≥第75百分位19）",
     "C": "通過（貼線）：平均近50 11.667（門檻11.364，+0.303）、近50 Top10有5個（≥2）、三區2/3/1、無三連、藍球12近50有6次（≥4）",
     "D": "通過：熱門度0（≤2，餘量2）、連號對0、≥27紅球4個、>31紅球1個、藍球13非熱門且非上期藍球14",
     "cross_set": "通過（貼下限）：distinct紅球20（下限20）、distinct藍球4、最大兩兩重疊1（≤1）"
    },
    "cumulative_vs_theory": {
     "per_strategy": {
      "A": {
       "tickets": 2,
       "red_hits": 1,
       "theory_red_hits": 2.1818,
       "se_total_red": 1.2273,
       "z_red": -0.963,
       "blue_hits": 0,
       "theory_blue": 0.125,
       "any_prize": 0,
       "theory_any_prize": 0.1342
      },
      "B": {
       "tickets": 2,
       "red_hits": 1,
       "theory_red_hits": 2.1818,
       "se_total_red": 1.2273,
       "z_red": -0.963,
       "blue_hits": 0,
       "theory_blue": 0.125,
       "any_prize": 0,
       "theory_any_prize": 0.1342
      },
      "C": {
       "tickets": 2,
       "red_hits": 3,
       "theory_red_hits": 2.1818,
       "se_total_red": 1.2273,
       "z_red": 0.667,
       "blue_hits": 0,
       "theory_blue": 0.125,
       "any_prize": 0,
       "theory_any_prize": 0.1342
      },
      "D": {
       "tickets": 2,
       "red_hits": 4,
       "theory_red_hits": 2.1818,
       "se_total_red": 1.2273,
       "z_red": 1.481,
       "blue_hits": 0,
       "theory_blue": 0.125,
       "any_prize": 0,
       "theory_any_prize": 0.1342
      }
     },
     "total": {
      "tickets": 8,
      "red_hits": 9,
      "theory_red_hits": 8.7273,
      "se_red_total": 2.4545,
      "z_red": 0.111,
      "blue_hits": 0,
      "theory_blue": 0.5,
      "se_blue": 0.6847,
      "z_blue": -0.73,
      "any_prize": 0,
      "theory_any_prize": 0.5368,
      "se_any_prize": 0.7076,
      "z_any_prize": -0.759
     },
     "method_note": "紅球標準誤以單注超幾何標準差0.8678按獨立近似合成（逐組n=2、合計n=8）；四組同場開獎且兩兩重疊≤1，注間相關性令實際標準誤略有偏差，樣本只有2期，z只作噪音範圍參考，單期/雙期唔觸發改方向",
     "interpretation": "逐組紅球z介乎−0.963至+1.481，全部喺噪音範圍；合計紅球9對理論8.727（z+0.111）；藍球0對0.5、任意獎級0對0.537均喺1個標準誤內。無持續偏離證據。"
    },
    "variant_backtests": {
     "window_200": {
      "from_issue": "2025096",
      "to_issue": "2026144",
      "draws": 200,
      "method": "expanding window，配對seed；v1對V22（distinct≥22）同VC30（C門檻1.25→1.30）",
      "v1_all": {
       "n": 800,
       "avg_red_hits": [
        1.0575,
        0.0304
       ],
       "blue_hit_rate": [
        0.06,
        0.0084
       ],
       "any_prize_rate": [
        0.065,
        0.0087
       ]
      },
      "V22_all": {
       "n": 800,
       "avg_red_hits": [
        1.085,
        0.0305
       ],
       "blue_hit_rate": [
        0.0563,
        0.0081
       ],
       "any_prize_rate": [
        0.0612,
        0.0085
       ]
      },
      "VC30_all": {
       "n": 800,
       "avg_red_hits": [
        1.06,
        0.0306
       ],
       "blue_hit_rate": [
        0.06,
        0.0084
       ],
       "any_prize_rate": [
        0.065,
        0.0087
       ]
      },
      "avg_distinct_reds": {
       "v1": 20.51,
       "V22": 22.04,
       "VC30": 20.52
      },
      "paired_diff_vs_v1": {
       "V22": {
        "A": {
         "n_pairs": 200,
         "red_hits_diff_mean_se": [
          0.11,
          0.0603
         ],
         "any_prize_diff_mean_se": [
          -0.005,
          0.018
         ]
        },
        "B": {
         "n_pairs": 200,
         "red_hits_diff_mean_se": [
          0.04,
          0.038
         ],
         "any_prize_diff_mean_se": [
          0.005,
          0.005
         ]
        },
        "C": {
         "n_pairs": 200,
         "red_hits_diff_mean_se": [
          -0.03,
          0.0387
         ],
         "any_prize_diff_mean_se": [
          -0.01,
          0.01
         ]
        },
        "D": {
         "n_pairs": 200,
         "red_hits_diff_mean_se": [
          -0.01,
          0.0616
         ],
         "any_prize_diff_mean_se": [
          -0.005,
          0.0194
         ]
        }
       },
       "VC30": {
        "A": {
         "n_pairs": 200,
         "red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "any_prize_diff_mean_se": [
          0,
          0.0
         ]
        },
        "B": {
         "n_pairs": 200,
         "red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "any_prize_diff_mean_se": [
          0,
          0.0
         ]
        },
        "C": {
         "n_pairs": 200,
         "red_hits_diff_mean_se": [
          0.015,
          0.0111
         ],
         "any_prize_diff_mean_se": [
          0,
          0.0
         ]
        },
        "D": {
         "n_pairs": 200,
         "red_hits_diff_mean_se": [
          -0.005,
          0.005
         ],
         "any_prize_diff_mean_se": [
          0,
          0.0
         ]
        }
       }
      },
      "generation_failures": {
       "v1": 0,
       "V22": 0,
       "VC30": 0
      },
      "interpretation": "V22平均distinct由20.51升至22.04（覆蓋較分散屬構造性結果），但配對任意獎級差異約0、紅球差異逐組不一致（A+0.110±0.060、B+0.040±0.038、C−0.030±0.039、D−0.010±0.062），未超出噪音；VC30對C紅球差異+0.015±0.011、任意獎級差異0。兩變體均無實質可重複改善，唔包裝成優化。"
     },
     "v1_300_refresh": {
      "window": {
       "from_issue": "2024147",
       "to_issue": "2026144",
       "draws": 300
      },
      "strategies": {
       "A": {
        "avg_red_hits": [
         1.05,
         0.051
        ],
        "blue_hit_rate": [
         0.0533,
         0.013
        ],
        "any_prize_rate": [
         0.06,
         0.0137
        ]
       },
       "B": {
        "avg_red_hits": [
         1.0133,
         0.0508
        ],
        "blue_hit_rate": [
         0.0533,
         0.013
        ],
        "any_prize_rate": [
         0.0567,
         0.0133
        ]
       },
       "C": {
        "avg_red_hits": [
         1.1133,
         0.0521
        ],
        "blue_hit_rate": [
         0.0767,
         0.0154
        ],
        "any_prize_rate": [
         0.0867,
         0.0162
        ]
       },
       "D": {
        "avg_red_hits": [
         1.1033,
         0.051
        ],
        "blue_hit_rate": [
         0.06,
         0.0137
        ],
        "any_prize_rate": [
         0.0667,
         0.0144
        ]
       }
      },
      "random_any_prize_rate": [
       0.0715,
       0.0033
      ],
      "interpretation": "300期刷新（2024147–2026144）：A1.050、B1.013、C1.113、D1.103對理論1.0909，全部喺約1.5個標準誤內，同v1基準結論一致：無可靠優勢。"
     }
    },
    "data_integrity": {
     "draws": 3541,
     "latest_issue": "2026144",
     "red_chi_square_df32": 46.48,
     "blue_chi_square_df15": 8.33,
     "sources": "四個來源（500 datachart、新浪、牛彩网、彩经趋势）期號/日期/號碼/注數一致；官方cwl.gov.cn被网宿云安全封鎖，公告頁待覆核；四等/五等單注金額呈現差異屬派獎合計呈現方式，唔影響本期計分",
     "rules_change": "2026年雙色球派獎活動進行中（二等奖特别奖、六等奖翻番奖、福运奖見新浪/彩经趋势欄位）；基礎獎級結構（三至六等固定獎）未變，派獎屬臨時推廣，唔令v1設定不適用；本期四組最高2紅0藍，任何獎級均未中，計分不受派獎呈現差異影響",
     "chi_note": "chi-square只作隨機一致性檢查，唔作號碼取向依據"
    },
    "alternative_directions": [
     "distinct≥22：覆蓋較分散，但200期配對回測未顯示命中/獎級改善超出噪音；26145再次distinct=20，列觀察，深檢視（20期）或累積更多回測證據先再評估，唔即時建議更改",
     "C門檻收緊（1.30）：回測差異約0；C貼線（26144、26145均+0.303）屬門檻附近嘅正常量度分布，唔事後改門檻",
     "D分獎校準：手上無逐獎級派彩/中獎注數完整序列可校準熱門度權重，唔聲稱有明確分獎改善",
     "預算/組數：維持四組紀律；任何方向只影響結構紀律、覆蓋同分獎風險，唔提高中獎概率"
    ],
    "evidence_bar_assessment": {
     "definition_compliance_failure": false,
     "sustained_deviation_beyond_noise_with_backtest_support": false,
     "substantive_repeatable_backtest_improvement": false,
     "d_popularity_calibration_gain": false,
     "data_rules_change_making_settings_inapplicable": false
    }
   },
   "structural_conclusion": "無需改方向：四組同跨組檢查全部通過v1定義（C貼線+0.303、distinct紅球20貼下限，屬觀察項）；累計2期8注紅球9對理論8.727（z+0.111），逐組|z|≤1.481，喺噪音範圍；200期變體配對回測同300期刷新均未顯示超出噪音嘅改善；數據完整性正常，派獎屬臨時推廣唔令舊設定不適用。26145維持ssq-v1生成。",
   "direction_change": "none"
  },
  {
   "issue": "26145",
   "issue_full": "2026145",
   "draw_date": "2026-12-17",
   "reviewed_at": "2026-12-17T22:30:00+08:00",
   "framework_version": "ssq-v1",
   "winning_reds": [
    4,
    9,
    10,
    14,
    22,
    32
   ],
   "winning_blue": 10,
   "sources": [
    {
     "name": "500.com datachart",
     "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
     "reds": [
      4,
      9,
      10,
      14,
      22,
      32
     ],
     "blue": 10,
     "date": "2026-12-17",
     "prize_fields": "0（21:41–22:15 多次重載仍未更新）"
    },
    {
     "name": "新浪彩票",
     "url": "https://lotto.sina.cn/open/openDetail.d.html?lottId=101&issueno=2026145",
     "issue": "2026145",
     "reds": [
      4,
      9,
      10,
      14,
      22,
      32
     ],
     "blue": 10,
     "date": "2026-12-17",
     "prize_fields": "暫無數據（獎池/銷量 0.00億，未更新）；26145 開獎新聞至 22:15 未刊出"
    },
    {
     "name": "彩经趋势 caijingqushi.com",
     "url": "https://www.caijingqushi.com/kaijiang/ssq/2026145.html",
     "issue": "2026145",
     "reds": [
      4,
      9,
      10,
      14,
      22,
      32
     ],
     "blue": 10,
     "date": "2026-12-17",
     "prize_fields": "中獎注數空白、一二等單注空白；獎池/銷量「-」未更新"
    },
    {
     "name": "中國福利彩票 cwl.gov.cn（官方，優先）",
     "url": "https://www.cwl.gov.cn/",
     "status": "被网宿云安全平台封鎖（首頁同雙色球頁兩入口、等候/重載/更換瀏覽環境後仍封鎖），未能取得官方公告對照；搜尋未找到已索引的2026145官方公告頁，待封鎖解除後覆核"
    },
    {
     "name": "中國福利彩票 cwl.gov.cn（官方，2026-12-18 覆核）",
     "url": "https://www.cwl.gov.cn/ygkj/ssq/kjgg/",
     "status": "2026-12-18 09:17–09:45 HKT 覆核仍被网宿云安全平台封鎖：首頁、/ygkj/ssq/kjgg/、/ygkj/wqkjgg/、/ygkj/ssq/ydjzjmx/ 多入口，等候最長600秒、重載、更換瀏覽環境（一次成功更換後仍封鎖，其後因暫無新瀏覽器可用被拒）均返回同一封鎖頁「网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...」，頁面無任何控件，未能取得2026145官方公告",
     "checked_at": "2026-12-18T09:45:00+08:00"
    },
    {
     "name": "新浪開獎新聞（2026-12-18 覆核補充）",
     "url": "https://sports.sina.com.cn/l/2026-12-17/doc-inkenfcw6879522.shtml",
     "issue": "2026145",
     "reds": [
      4,
      9,
      10,
      14,
      22,
      32
     ],
     "blue": 10,
     "date": "2026-12-17",
     "prize_fields": "12億大派奖第18期：一等獎90注單注111萬餘元（觸發封頂，歷史最低）；二等獎467注單注4.7萬餘元，其中357注二等獎特別獎加獎5.6萬餘元（派獎後10.3萬餘元）；六等獎翻番獎625萬餘注每注加獎5元；銷量4.02億餘元；獎池餘額12.83億餘元；二等特別獎派完，26146起僅六等翻番獎（餘額119,386,680元）。第三方報道，待官方確認"
    },
    {
     "name": "彩经趋势 caijingqushi.com（2026-12-18 覆核更新）",
     "url": "https://www.caijingqushi.com/kaijiang/ssq/2026145.html",
     "issue": "2026145",
     "reds": [
      4,
      9,
      10,
      14,
      22,
      32
     ],
     "blue": 10,
     "date": "2026-12-17",
     "prize_fields": "2026-12-18 09:18 HKT 頁面：一等獎90注×1,111,111元；二等獎467注×47,911元；三等獎3,387注×3,000元；銷量4.03億；獎池12.83億。與新浪新聞注數一致；其四等500元/五等30元與基本獎級（200/10元）不符，唔採用，待官方確認"
    }
   ],
   "sources_agree": true,
   "official_first_second_prize": "官方核實（2027-01-01 補核）：一等獎 90 注 × ¥1,111,111；二等獎 467 注 × ¥47,911；二等獎特別獎 357 注 × ¥56,022；銷量 ¥402,824,472；獎池 ¥1,283,325,030。來源：河北省福彩中心（燕趙福彩網）刊出嘅官方開獎公告圖逐項核對（https://www.hebfucai.cn/xwzx/zjlb/882454036512837.html），同杭州福彩官方開獎列表、500.com、樂彩網全部一致。中國福利彩票官網 cwl.gov.cn 官方公告（https://www.cwl.gov.cn/c/2026/12/17/676777.shtml）2027-01-01 再試仍被网宿云安全平台封鎖（HTTP 403），未能直讀；號碼、計分同累計不變。之後每期覆盤先試官網，封鎖就用杭州福彩官方列表＋多來源一致第三方數據補齊並標明來源，唔再留空白。",
   "results": {
    "A": {
     "reds": [
      2,
      5,
      17,
      20,
      26,
      33
     ],
     "blue": 15,
     "matched_reds": [],
     "red_hits": 0,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "B": {
     "reds": [
      4,
      11,
      14,
      25,
      29,
      32
     ],
     "blue": 7,
     "matched_reds": [
      4,
      14,
      32
     ],
     "red_hits": 3,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "C": {
     "reds": [
      5,
      13,
      14,
      16,
      21,
      30
     ],
     "blue": 12,
     "matched_reds": [
      14
     ],
     "red_hits": 1,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "D": {
     "reds": [
      1,
      12,
      24,
      27,
      29,
      33
     ],
     "blue": 4,
     "matched_reds": [],
     "red_hits": 0,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    }
   },
   "cumulative": {
    "issues_reviewed": 3,
    "tickets": 12,
    "total_red_hits": 13,
    "blue_hits": 0,
    "any_prize_tickets": 0
   },
   "theory_expectation": {
    "total_red_hits_12_tickets": 13.0909,
    "blue_hits_12_tickets": 0.75,
    "any_prize_12_tickets": 0.8052,
    "total_red_hits_4_tickets": 4.3636,
    "blue_hits_4_tickets": 0.25,
    "any_prize_4_tickets": 0.2684
   },
   "reproducibility": {
    "seed_key": "26145",
    "based_on_latest_issue": "2026144",
    "match": true,
    "cross_set": {
     "distinct_reds": 20,
     "distinct_blues": 4,
     "pairwise_red_overlap": {
      "A-B": 0,
      "A-C": 1,
      "A-D": 1,
      "B-C": 1,
      "B-D": 1,
      "C-D": 0
     },
     "max_pairwise_red_overlap": 1,
     "total_score": 72.2241
    }
   },
   "definition_checks": {
    "A": {
     "pass": true,
     "metrics": {
      "sum": 103,
      "odd": 3,
      "zones": [
       2,
       2,
       2
      ],
      "span": 31,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 3.833,
      "overall_avg_red_omission": 3.848,
      "red_omission_top8_count": 1,
      "avg_red_last50": 9.167,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 3,
      "blue_omission": 13,
      "blue_last50": 2,
      "popularity_score": 0,
      "reds_ge_27": 1,
      "reds_gt_31": 1
     }
    },
    "B": {
     "pass": true,
     "metrics": {
      "sum": 115,
      "odd": 3,
      "zones": [
       2,
       1,
       3
      ],
      "span": 28,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 7.667,
      "overall_avg_red_omission": 3.848,
      "red_omission_top8_count": 5,
      "avg_red_last50": 9.667,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 2,
      "blue_omission": 46,
      "blue_last50": 1,
      "popularity_score": 0,
      "reds_ge_27": 2,
      "reds_gt_31": 1
     }
    },
    "C": {
     "pass": true,
     "metrics": {
      "sum": 99,
      "odd": 3,
      "zones": [
       1,
       4,
       1
      ],
      "span": 25,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 2.333,
      "overall_avg_red_omission": 3.848,
      "red_omission_top8_count": 1,
      "avg_red_last50": 11.667,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 5,
      "blue_omission": 7,
      "blue_last50": 6,
      "popularity_score": 2,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     }
    },
    "D": {
     "pass": true,
     "metrics": {
      "sum": 126,
      "odd": 4,
      "zones": [
       1,
       1,
       4
      ],
      "span": 32,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 3.667,
      "overall_avg_red_omission": 3.848,
      "red_omission_top8_count": 1,
      "avg_red_last50": 8.333,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 0,
      "blue_omission": 25,
      "blue_last50": 5,
      "popularity_score": 0,
      "reds_ge_27": 3,
      "reds_gt_31": 1
     }
    }
   },
   "structural_inspection": {
    "definition_compliance": {
     "A": "通過：奇數3（=3）、和值103（85–120，距最近邊界17）、三區2/2/2、跨度31（≥18，+13）、連號對0（≤1）、藍球15遺漏13（≤18.5，餘量5.5）",
     "B": "通過：平均遺漏7.667（門檻6.158，+1.509）、遺漏Top8有5個（≥2）、三區2/1/3、無三連、藍球07遺漏46（≥第75百分位20）",
     "C": "通過（貼線）：平均近50 11.667（門檻11.364，+0.303）、近50 Top10有5個（≥2）、三區1/4/1、無三連、藍球12近50有6次（≥4）",
     "D": "通過：熱門度0（≤2，餘量2）、連號對0、≥27紅球3個、>31紅球1個、藍球04非熱門且非上期藍球08",
     "cross_set": "通過（貼下限）：distinct紅球20（下限20）、distinct藍球4、最大兩兩重疊1（≤1）",
     "reproducibility": "v1 期數：seed 26145 重跑 make_sets 重現已發出號碼（match=true），無實現錯誤"
    },
    "cumulative_vs_theory": {
     "per_strategy": {
      "A": {
       "tickets": 3,
       "red_hits": 1,
       "theory_red_hits": 3.2727,
       "se_total_red": 1.5031,
       "z_red": -1.512,
       "blue_hits": 0,
       "theory_blue": 0.1875,
       "se_blue": 0.4193,
       "z_blue": -0.447,
       "any_prize": 0,
       "theory_any_prize": 0.2013,
       "se_any_prize": 0.4334,
       "z_any_prize": -0.465
      },
      "B": {
       "tickets": 3,
       "red_hits": 4,
       "theory_red_hits": 3.2727,
       "se_total_red": 1.5031,
       "z_red": 0.484,
       "blue_hits": 0,
       "theory_blue": 0.1875,
       "se_blue": 0.4193,
       "z_blue": -0.447,
       "any_prize": 0,
       "theory_any_prize": 0.2013,
       "se_any_prize": 0.4334,
       "z_any_prize": -0.465
      },
      "C": {
       "tickets": 3,
       "red_hits": 4,
       "theory_red_hits": 3.2727,
       "se_total_red": 1.5031,
       "z_red": 0.484,
       "blue_hits": 0,
       "theory_blue": 0.1875,
       "se_blue": 0.4193,
       "z_blue": -0.447,
       "any_prize": 0,
       "theory_any_prize": 0.2013,
       "se_any_prize": 0.4334,
       "z_any_prize": -0.465
      },
      "D": {
       "tickets": 3,
       "red_hits": 4,
       "theory_red_hits": 3.2727,
       "se_total_red": 1.5031,
       "z_red": 0.484,
       "blue_hits": 0,
       "theory_blue": 0.1875,
       "se_blue": 0.4193,
       "z_blue": -0.447,
       "any_prize": 0,
       "theory_any_prize": 0.2013,
       "se_any_prize": 0.4334,
       "z_any_prize": -0.465
      }
     },
     "total": {
      "tickets": 12,
      "red_hits": 13,
      "theory_red_hits": 13.0908,
      "se_red_total": 3.0061,
      "z_red": -0.03,
      "blue_hits": 0,
      "theory_blue": 0.75,
      "se_blue": 0.8385,
      "z_blue": -0.894,
      "any_prize": 0,
      "theory_any_prize": 0.8052,
      "se_any_prize": 0.8667,
      "z_any_prize": -0.929
     },
     "by_version": {
      "ssq-v1": {
       "issues_reviewed": 3,
       "tickets": 12,
       "red_hits": 13,
       "theory_red_hits": 13.0909,
       "z_red": -0.03,
       "blue_hits": 0,
       "theory_blue": 0.75,
       "z_blue": -0.894,
       "any_prize": 0,
       "theory_any_prize": 0.8052,
       "z_any_prize": -0.929
      },
      "ssq-v2": {
       "issues_reviewed": 0,
       "tickets": 0,
       "red_hits": 0,
       "theory_red_hits": 0,
       "blue_hits": 0,
       "any_prize": 0,
       "note": "26146 起計"
      }
     },
     "method_note": "紅球標準誤以單注超幾何標準差0.8678按獨立近似合成（逐組n=3、合計n=12）；四組同場開獎且兩兩重疊≤1，注間相關性令實際標準誤略有偏差，樣本只有3期，z只作噪音範圍參考，單期唔觸發改方向",
     "interpretation": "逐組紅球z介乎−1.512至+0.484，全部喺噪音範圍；合計紅球13對理論13.091（z−0.030）；藍球0對0.75（z−0.894）、任意獎級0對0.805（z−0.929）均喺1個標準誤內。無持續偏離證據。本期B組3紅0藍未達五等（需3紅+藍或4紅），四組無獎級。"
    },
    "variant_backtests": {
     "window_200_v2": {
      "from_issue": "2025097",
      "to_issue": "2026145",
      "draws": 200,
      "method": "expanding window; ssq-v2 scored generation (phase-1 proven optimum example; lex phase skipped for backtest speed); variants share one prepare per target",
      "results": {
       "v2": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.12,
           0.0654
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.06,
           0.0586
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "C": {
          "avg_red_hits": [
           1.185,
           0.0592
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.44,
         0.109
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.315,
        "share_distinct_eq_20": 0.74
       },
       "V22": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.02,
           0.0616
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.05,
           0.0154
          ]
         },
         "B": {
          "avg_red_hits": [
           1.055,
           0.0588
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "C": {
          "avg_red_hits": [
           1.185,
           0.0588
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "D": {
          "avg_red_hits": [
           1.065,
           0.0604
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.325,
         0.0872
        ],
        "blue_hits_total": 48,
        "any_prize_total": 52,
        "avg_distinct_reds": 22,
        "share_distinct_eq_20": 0.0,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            -0.1,
            0.0745
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0087
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.01
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            -0.01,
            0.0283
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          -0.115,
          0.0782
         ],
         "total_red_hits_diff_z": -1.471
        }
       },
       "VC30": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.12,
           0.0654
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.06,
           0.0586
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "C": {
          "avg_red_hits": [
           1.185,
           0.0592
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.44,
         0.109
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.315,
        "share_distinct_eq_20": 0.74,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VB18": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.12,
           0.0654
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.06,
           0.0586
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "C": {
          "avg_red_hits": [
           1.185,
           0.0592
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.44,
         0.109
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.315,
        "share_distinct_eq_20": 0.74,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VD1": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.12,
           0.0654
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.06,
           0.0586
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "C": {
          "avg_red_hits": [
           1.185,
           0.0592
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.44,
         0.109
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.315,
        "share_distinct_eq_20": 0.74,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VBLUE": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.12,
           0.0654
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.06,
           0.0586
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "C": {
          "avg_red_hits": [
           1.185,
           0.0592
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.44,
         0.109
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.315,
        "share_distinct_eq_20": 0.74,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VDISP": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.105,
           0.0593
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.055,
           0.0575
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "C": {
          "avg_red_hits": [
           1.18,
           0.0582
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "D": {
          "avg_red_hits": [
           1.08,
           0.0626
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.42,
         0.104
        ],
        "blue_hits_total": 48,
        "any_prize_total": 53,
        "avg_distinct_reds": 20.35,
        "share_distinct_eq_20": 0.71,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            -0.015,
            0.0455
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0194
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0229
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0.005,
            0.0287
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          -0.02,
          0.06
         ],
         "total_red_hits_diff_z": -0.333
        }
       }
      },
      "v2_repetition": {
       "pairs": 199,
       "same_set_as_prev": {
        "A": 0.4121,
        "B": 0.2513,
        "C": 0.4171,
        "D": 0.5829
       }
      },
      "interpretation": "v2 現行：每期四注紅球 4.44（SE 0.109，理論 4.3636）、藍球合計 48（理論 50.0）、任意獎級合計 54（理論 53.7）、distinct 平均 20.315（=20 佔 0.74）；V22：配對紅球總差 -0.115（SE 0.0782，z -1.471）、藍球合計 48、任意獎級合計 52、distinct 平均 22；VC30：配對紅球總差 +0（SE 0.0，z None）、藍球合計 48、任意獎級合計 54、distinct 平均 20.315；VB18：配對紅球總差 +0（SE 0.0，z None）、藍球合計 48、任意獎級合計 54、distinct 平均 20.315；VD1：配對紅球總差 +0（SE 0.0，z None）、藍球合計 48、任意獎級合計 54、distinct 平均 20.315；VBLUE：配對紅球總差 +0（SE 0.0，z None）、藍球合計 48、任意獎級合計 54、distinct 平均 20.315；VDISP：配對紅球總差 -0.02（SE 0.06，z -0.333）、藍球合計 48、任意獎級合計 53、distinct 平均 20.35。六個變體配對總紅球差異 |z| 最大 1.471，未有變體顯示超出噪音嘅實質可重複改善；distinct≥22 覆蓋較分散屬構造性結果，命中/獎級差異喺噪音範圍。唔包裝成優化。"
     },
     "v2_approval_basis_300": "300期配對（2024147–2026144）：v1 4.402 對 v2 4.318（理論4.364，配對差z−0.80）；本期26145屬v1覆盤，v2累計由26146起計，唔將v1期數混入v2表現。"
    },
    "data_integrity": {
     "draws": 3542,
     "latest_issue": "2026145",
     "red_chi_square_df32": 46.91,
     "blue_chi_square_df15": 8.19,
     "sources": "三個獨立來源（500 datachart、新浪彩票、彩经趋势）期號/日期/號碼一致；官方cwl.gov.cn被网宿云安全封鎖，公告待覆核；一二等獎注數/金額、銷量、獎池三源一致地未公布（非互相矛盾），本期無獎級，計分不受影響",
     "rules_change": "2026年雙色球派獎活動進行中（26144為第17期，26145二等獎特別獎2000萬、六等獎翻番獎餘額150,649,950元見新浪26144報道）；基礎獎級結構（三至六等固定獎）未變，派獎屬臨時推廣，唔令現行設定不適用",
     "chi_note": "chi-square只作隨機一致性檢查，唔作號碼取向依據"
    },
    "alternative_directions": [
     "distinct≥22：200期v2配對回測覆蓋較分散但命中/獎級差異喺噪音範圍；26146 distinct=20貼下限屬v2已知性格（總分最大化代價），記錄觀察，深檢視（20期）再評估，唔即時建議更改",
     "C門檻收緊（1.30）：v1三期C均貼線+0.303，v2生成C餘量明顯擴大（26146 C平均近50 13.833，+2.469），貼線問題喺v2下已緩解；VC30配對差異喺噪音範圍，唔事後改門檻",
     "B遺漏門檻收緊（1.8）：VB18配對差異喺噪音範圍，無實質改善證據",
     "D熱門度收緊（≤1）/分獎校準：VD1配對差異喺噪音範圍；手上無逐獎級派彩/中獎注數完整序列可校準熱門度權重，唔聲稱有明確分獎改善",
     "藍球規則（C藍球近50≥5）同跨期分散（VDISP）：配對差異喺噪音範圍；v2相鄰期重複屬預期性格，唔當異常",
     "預算/組數：維持四組紀律；任何方向只影響結構紀律、覆蓋同分獎風險，唔提高中獎概率"
    ],
    "evidence_bar_assessment": {
     "definition_compliance_failure": false,
     "sustained_deviation_beyond_noise_with_backtest_support": false,
     "substantive_repeatable_backtest_improvement": false,
     "d_popularity_calibration_gain": false,
     "data_rules_change_making_settings_inapplicable": false
    }
   },
   "structural_conclusion": "無需改方向：四組同跨組檢查全部通過v1定義（C貼線+0.303、distinct紅球20貼下限，屬觀察項；seed重現驗證通過）；累計3期12注紅球13對理論13.091（z−0.030），逐組|z|≤1.512，喺噪音範圍；200期v2變體配對回測（distinct≥22、C 1.30、B 1.8、D≤1、藍球、跨期分散）均未顯示超出噪音嘅改善；數據完整性正常，派獎屬臨時推廣唔令舊設定不適用。26146起按已批准ssq-v2生成。",
   "direction_change": "none",
   "official_recheck_2026_12_18": {
    "checked_at": "2026-12-18T09:45:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/ssq/kjgg/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/",
     "https://www.cwl.gov.cn/ygkj/ssq/ydjzjmx/"
    ],
    "winning_numbers_match_third_party": true,
    "third_party_prize_figures_consistent": true,
    "scoring_changed": false,
    "cumulative_changed": false,
    "generation_26146_changed": false,
    "next_step": "待 cwl.gov.cn 封鎖解除後再核官方公告（一二等獎注數/金額、銷量、獎池確切數字）；在此之前官方數字維持未核實，唔以第三方數字代替"
   },
   "official_recheck_2026_12_20": {
    "checked_at": "2026-12-20T21:44:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/",
     "http://www.cwl.gov.cn/"
    ],
    "winning_numbers_match_third_party": true,
    "third_party_figures_now_consistent": {
     "sales_cny": 402824472,
     "pool_cny": 1283325030,
     "first_prize": [
      90,
      1111111
     ],
     "second_prize": [
      467,
      47911
     ],
     "sources": [
      "500.com datachart",
      "新浪彩票",
      "樂彩網 17500.cn"
     ],
     "note": "三個第三方來源對銷量/獎池完全一致，500.com與新浪對一二等獎注數/金額一致；仍屬第三方數字，未經官方核實，唔作官方數字"
    },
    "scoring_changed": false,
    "cumulative_changed": false,
    "next_step": "官方仍封鎖：26147 覆盤運行時再試 cwl.gov.cn 補核 2026145；核實完成前官方數字維持未核實，唔以第三方數字代替。待辦條款保留。"
   },
   "official_recheck_2026_12_22": {
    "checked_at": "2026-12-22T21:41:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/"
    ],
    "note": "等候重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，26148 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2026_12_24": {
    "checked_at": "2026-12-24T21:46:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，26149 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2026_12_27": {
    "checked_at": "2026-12-27T21:42:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，26150 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2026_12_29": {
    "checked_at": "2026-12-29T21:42:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，26151 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2026_12_31": {
    "checked_at": "2026-12-31T21:43:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，27001 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "prize_verification_2027_01_01": {
    "verified_at": "2027-01-01T10:25:00+08:00",
    "level": "官方核實",
    "draw_date": "2026-12-17",
    "reds": [
     4,
     9,
     10,
     14,
     22,
     32
    ],
    "blue": 10,
    "sales_cny": 402824472,
    "pool_cny": 1283325030,
    "first_prize": {
     "count": 90,
     "amount_cny": 1111111
    },
    "second_prize": {
     "count": 467,
     "amount_cny": 47911
    },
    "second_prize_special": {
     "count": 357,
     "amount_cny": 56022
    },
    "official_announcement_url": "https://www.cwl.gov.cn/c/2026/12/17/676777.shtml",
    "official_announcement_direct_read": false,
    "official_announcement_block": "cwl.gov.cn 2027-01-01 再試仍 HTTP 403（网宿云安全平台封鎖）",
    "sources": [
     {
      "name": "杭州福彩官方開獎列表",
      "url": "https://www.hzfucai.net/kjgg/ssq",
      "covers": "期號/日期/紅藍號碼/銷量/一二三等獎注數，逐期連結 cwl.gov.cn 官方公告"
     },
     {
      "name": "500.com datachart",
      "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
      "covers": "獎池/一二等獎注數金額/銷量（第三方）"
     },
     {
      "name": "樂彩網 17500.cn",
      "url": "https://www.17500.cn/kj/detail-ssq-202626145.html",
      "covers": "投注總額/獎池/各獎級注數金額（第三方）"
     },
     {
      "name": "河北省福彩中心燕趙福彩網官方公告圖",
      "url": "https://www.hebfucai.cn/xwzx/zjlb/882454036512837.html",
      "covers": "官方開獎公告全文逐項（銷量/各獎級/獎池）"
     }
    ],
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2027_01_01": {
    "checked_at": "2027-01-01T10:25:00+08:00",
    "official_status": "cwl_blocked_403_filled_via_official_channels_and_multi_source",
    "note": "按用戶 2027-01-01 要求：官方封鎖就聯網搜尋其他可靠來源補齊，標明來源同核實程度，唔留空白。詳見 prize_verification_2027_01_01。",
    "scoring_changed": false,
    "cumulative_changed": false
   }
  },
  {
   "issue": "26146",
   "issue_full": "2026146",
   "draw_date": "2026-12-20",
   "reviewed_at": "2026-12-20T21:52:00+08:00",
   "framework_version": "ssq-v2",
   "winning_reds": [
    2,
    11,
    13,
    15,
    25,
    31
   ],
   "winning_blue": 14,
   "sources": [
    {
     "name": "500.com datachart",
     "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
     "reds": [
      2,
      11,
      13,
      15,
      25,
      31
     ],
     "blue": 14,
     "date": "2026-12-20",
     "prize_fields": "獎池/一二等獎注數金額/總投注額均為0（21:41–21:44 HKT 查核時未更新）"
    },
    {
     "name": "新浪彩票",
     "url": "https://lottery.sina.com.cn/kaijiang/detail.shtml?game=101",
     "issue": "2026146",
     "reds": [
      2,
      11,
      13,
      15,
      25,
      31
     ],
     "blue": 14,
     "date": "2026-12-20",
     "prize_fields": "本期銷量¥0、獎池¥0、獎級表「暂无数据」（未公布）"
    },
    {
     "name": "樂彩網 17500.cn",
     "url": "https://www.17500.cn/kj/list-ssq.html",
     "issue": "2026146",
     "reds": [
      2,
      11,
      13,
      15,
      25,
      31
     ],
     "blue": 14,
     "date": "2026-12-20",
     "prize_fields": "投注額0、獎池0、獎級詳情空白（未公布）"
    },
    {
     "name": "中國福利彩票 cwl.gov.cn（官方，優先）",
     "url": "https://www.cwl.gov.cn/",
     "status": "被网宿云安全平台封鎖（首頁、/ygkj/wqkjgg/ssq/、http 入口、等候重載、更換瀏覽環境後仍顯示同一封鎖頁「网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...」），未能取得官方公告對照；待封鎖解除後覆核"
    }
   ],
   "sources_agree": true,
   "official_first_second_prize": "已補齊（官方渠道＋多來源一致）（2027-01-01 補核）：一等獎 5 注 × ¥10,000,000；二等獎 123 注 × ¥280,519；二等獎特別獎派送已於 26145 期結束，本期無；銷量 ¥409,698,840；獎池 ¥1,336,836,809。來源：期號/日期/紅藍號碼/銷量/一二三等獎注數經杭州福彩官方開獎列表核實（https://www.hzfucai.net/kjgg/ssq，該列表逐期連結中國福利彩票官方公告）；一二等獎單注金額同獎池確切數字由 500.com datachart 同樂彩網 17500.cn 兩個獨立來源一致提供，屬多來源一致嘅第三方數據，唔冒充官方直讀。中國福利彩票官網 cwl.gov.cn 官方公告（https://www.cwl.gov.cn/c/2026/12/20/676996.shtml）2027-01-01 再試仍被网宿云安全平台封鎖（HTTP 403），未能直讀；號碼、計分同累計不變。之後每期覆盤先試官網，封鎖就用杭州福彩官方列表＋多來源一致第三方數據補齊並標明來源，唔再留空白。",
   "results": {
    "A": {
     "reds": [
      7,
      8,
      14,
      17,
      27,
      30
     ],
     "blue": 15,
     "matched_reds": [],
     "red_hits": 0,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "B": {
     "reds": [
      2,
      11,
      19,
      25,
      26,
      29
     ],
     "blue": 7,
     "matched_reds": [
      2,
      11,
      25
     ],
     "red_hits": 3,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "C": {
     "reds": [
      4,
      10,
      13,
      22,
      26,
      30
     ],
     "blue": 12,
     "matched_reds": [
      13
     ],
     "red_hits": 1,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "D": {
     "reds": [
      1,
      3,
      27,
      29,
      31,
      33
     ],
     "blue": 1,
     "matched_reds": [
      31
     ],
     "red_hits": 1,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    }
   },
   "cumulative": {
    "issues_reviewed": 4,
    "tickets": 16,
    "total_red_hits": 18,
    "blue_hits": 0,
    "any_prize_tickets": 0
   },
   "theory_expectation": {
    "total_red_hits_16_tickets": 17.4544,
    "blue_hits_16_tickets": 1.0,
    "any_prize_16_tickets": 1.0736,
    "total_red_hits_4_tickets": 4.3636,
    "blue_hits_4_tickets": 0.25,
    "any_prize_4_tickets": 0.2684
   },
   "reproducibility": {
    "method": "deterministic-rerun (v2, no seed)",
    "identical": true,
    "matches_issued_26146": true,
    "gen_seconds": [
     2.8,
     0.4
    ],
    "optimality": {
     "total_scaled_exact": 142110462,
     "optimal_red_total_scaled": 116108640,
     "blue_total_scaled": 26001822,
     "match": true,
     "candidate_counts": {
      "A": 148748,
      "B": 38694,
      "C": 18453,
      "D": 282673
     },
     "cross_set_cost_scaled": 35040,
     "search_nodes": 354,
     "detail": "總分等於分支定界證明嘅全球最高（total_scaled_exact = optimal_red_total_scaled + blue_total_scaled），同分字典序由phase2保證，每組strategy_pass通過"
    }
   },
   "definition_checks": {
    "A": {
     "pass": true,
     "metrics": {
      "sum": 103,
      "odd": 3,
      "zones": [
       2,
       2,
       2
      ],
      "span": 23,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 2,
      "overall_avg_red_omission": 3.909,
      "red_omission_top8_count": 1,
      "avg_red_last50": 9.333,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 2,
      "blue_omission": 14,
      "blue_last50": 2,
      "popularity_score": 4,
      "reds_ge_27": 2,
      "reds_gt_31": 0
     }
    },
    "B": {
     "pass": true,
     "metrics": {
      "sum": 112,
      "odd": 4,
      "zones": [
       2,
       1,
       3
      ],
      "span": 27,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 9.333,
      "overall_avg_red_omission": 3.909,
      "red_omission_top8_count": 6,
      "avg_red_last50": 8.667,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 1,
      "blue_omission": 47,
      "blue_last50": 1,
      "popularity_score": 1,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     }
    },
    "C": {
     "pass": true,
     "metrics": {
      "sum": 105,
      "odd": 1,
      "zones": [
       2,
       2,
       2
      ],
      "span": 26,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 2,
      "overall_avg_red_omission": 3.909,
      "red_omission_top8_count": 1,
      "avg_red_last50": 13.833,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 6,
      "blue_omission": 8,
      "blue_last50": 6,
      "popularity_score": 1,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     }
    },
    "D": {
     "pass": true,
     "metrics": {
      "sum": 124,
      "odd": 6,
      "zones": [
       2,
       0,
       4
      ],
      "span": 32,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 3.333,
      "overall_avg_red_omission": 3.909,
      "red_omission_top8_count": 1,
      "avg_red_last50": 8.167,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 0,
      "blue_omission": 4,
      "blue_last50": 1,
      "popularity_score": 0,
      "reds_ge_27": 4,
      "reds_gt_31": 1
     }
    }
   },
   "structural_inspection": {
    "definition_compliance": {
     "A": "通過：奇數3（=3）、和值103（85–120，距最近邊界17）、三區2/2/2、跨度23（≥18，+5）、連號對1（≤1）、藍球15遺漏14（≤19.062，餘量5.062）",
     "B": "通過：平均遺漏9.333（門檻6.255，+3.078）、遺漏Top8有6個（≥2）、三區2/1/3、無三連、藍球07遺漏47（≥第75百分位21）",
     "C": "通過：平均近50 13.833（門檻11.364，+2.469）、近50 Top10有6個（≥2）、三區2/2/2、無三連、藍球12近50有6次（≥4）",
     "D": "通過：熱門度0（≤2，餘量2）、連號對0、≥27紅球4個、>31紅球1個、藍球01非熱門且非上期藍球10",
     "cross_set": "通過（貼下限）：distinct紅球20（下限20）、distinct藍球4、最大兩兩重疊1（≤1）",
     "optimality": "通過：重跑 make_sets_scored 兩次逐字相同並同已發出號碼一致；總分83.5865等於分支定界證明嘅全球最高（total_scaled_exact 142,110,462 = 紅球最優116,108,640 + 藍球最優26,001,822），同分字典序正確，每組 strategy_pass 通過，唔屬實現錯誤"
    },
    "cumulative_vs_theory": {
     "by_version": {
      "ssq-v1": {
       "per_strategy": {
        "A": {
         "tickets": 3,
         "red_hits": 1,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": -1.512,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        },
        "B": {
         "tickets": 3,
         "red_hits": 4,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": 0.484,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        },
        "C": {
         "tickets": 3,
         "red_hits": 4,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": 0.484,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        },
        "D": {
         "tickets": 3,
         "red_hits": 4,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": 0.484,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        }
       },
       "total": {
        "tickets": 12,
        "red_hits": 13,
        "theory_red_hits": 13.0908,
        "se_red_total": 3.0061,
        "z_red": -0.03,
        "blue_hits": 0,
        "theory_blue": 0.75,
        "se_blue": 0.8385,
        "z_blue": -0.894,
        "any_prize": 0,
        "theory_any_prize": 0.8052,
        "se_any_prize": 0.8667,
        "z_any_prize": -0.929
       }
      },
      "ssq-v2": {
       "per_strategy": {
        "A": {
         "tickets": 1,
         "red_hits": 0,
         "theory_red_hits": 1.0909,
         "se_total_red": 0.8678,
         "z_red": -1.257,
         "blue_hits": 0,
         "theory_blue": 0.0625,
         "se_blue": 0.2421,
         "z_blue": -0.258,
         "any_prize": 0,
         "theory_any_prize": 0.0671,
         "se_any_prize": 0.2502,
         "z_any_prize": -0.268
        },
        "B": {
         "tickets": 1,
         "red_hits": 3,
         "theory_red_hits": 1.0909,
         "se_total_red": 0.8678,
         "z_red": 2.2,
         "blue_hits": 0,
         "theory_blue": 0.0625,
         "se_blue": 0.2421,
         "z_blue": -0.258,
         "any_prize": 0,
         "theory_any_prize": 0.0671,
         "se_any_prize": 0.2502,
         "z_any_prize": -0.268
        },
        "C": {
         "tickets": 1,
         "red_hits": 1,
         "theory_red_hits": 1.0909,
         "se_total_red": 0.8678,
         "z_red": -0.105,
         "blue_hits": 0,
         "theory_blue": 0.0625,
         "se_blue": 0.2421,
         "z_blue": -0.258,
         "any_prize": 0,
         "theory_any_prize": 0.0671,
         "se_any_prize": 0.2502,
         "z_any_prize": -0.268
        },
        "D": {
         "tickets": 1,
         "red_hits": 1,
         "theory_red_hits": 1.0909,
         "se_total_red": 0.8678,
         "z_red": -0.105,
         "blue_hits": 0,
         "theory_blue": 0.0625,
         "se_blue": 0.2421,
         "z_blue": -0.258,
         "any_prize": 0,
         "theory_any_prize": 0.0671,
         "se_any_prize": 0.2502,
         "z_any_prize": -0.268
        }
       },
       "total": {
        "tickets": 4,
        "red_hits": 5,
        "theory_red_hits": 4.3636,
        "se_red_total": 1.7356,
        "z_red": 0.367,
        "blue_hits": 0,
        "theory_blue": 0.25,
        "se_blue": 0.4841,
        "z_blue": -0.516,
        "any_prize": 0,
        "theory_any_prize": 0.2684,
        "se_any_prize": 0.5004,
        "z_any_prize": -0.536
       }
      },
      "total": {
       "per_strategy": {
        "A": {
         "tickets": 4,
         "red_hits": 1,
         "theory_red_hits": 4.3636,
         "se_total_red": 1.7356,
         "z_red": -1.938,
         "blue_hits": 0,
         "theory_blue": 0.25,
         "se_blue": 0.4841,
         "z_blue": -0.516,
         "any_prize": 0,
         "theory_any_prize": 0.2684,
         "se_any_prize": 0.5004,
         "z_any_prize": -0.536
        },
        "B": {
         "tickets": 4,
         "red_hits": 7,
         "theory_red_hits": 4.3636,
         "se_total_red": 1.7356,
         "z_red": 1.519,
         "blue_hits": 0,
         "theory_blue": 0.25,
         "se_blue": 0.4841,
         "z_blue": -0.516,
         "any_prize": 0,
         "theory_any_prize": 0.2684,
         "se_any_prize": 0.5004,
         "z_any_prize": -0.536
        },
        "C": {
         "tickets": 4,
         "red_hits": 5,
         "theory_red_hits": 4.3636,
         "se_total_red": 1.7356,
         "z_red": 0.367,
         "blue_hits": 0,
         "theory_blue": 0.25,
         "se_blue": 0.4841,
         "z_blue": -0.516,
         "any_prize": 0,
         "theory_any_prize": 0.2684,
         "se_any_prize": 0.5004,
         "z_any_prize": -0.536
        },
        "D": {
         "tickets": 4,
         "red_hits": 5,
         "theory_red_hits": 4.3636,
         "se_total_red": 1.7356,
         "z_red": 0.367,
         "blue_hits": 0,
         "theory_blue": 0.25,
         "se_blue": 0.4841,
         "z_blue": -0.516,
         "any_prize": 0,
         "theory_any_prize": 0.2684,
         "se_any_prize": 0.5004,
         "z_any_prize": -0.536
        }
       },
       "total": {
        "tickets": 16,
        "red_hits": 18,
        "theory_red_hits": 17.4544,
        "se_red_total": 3.4712,
        "z_red": 0.157,
        "blue_hits": 0,
        "theory_blue": 1.0,
        "se_blue": 0.9682,
        "z_blue": -1.033,
        "any_prize": 0,
        "theory_any_prize": 1.0736,
        "se_any_prize": 1.0008,
        "z_any_prize": -1.073
       }
      }
     },
     "method_note": "紅球標準誤以單注超幾何標準差0.8678按獨立近似合成；四組同場開獎且兩兩重疊≤1，注間相關性令實際標準誤略有偏差。v2 只有1期（4注），逐組 z 只作噪音範圍參考，單期唔觸發改方向",
     "interpretation": "v2 首期：紅球5對理論4.3636（z +0.367），逐組 z 介乎−1.257至+2.200（B 組3紅，單注樣本）；藍球0對0.25、任意獎級0對0.2684。總累計（v1+v2，4期16注）：紅球18對17.4544（z +0.157）、藍球0對1.0（z -1.033）、任意獎級0對1.0736（z -1.073），全部喺噪音範圍，無持續偏離證據。"
    },
    "variant_backtests": {
     "window_200_v2": {
      "from_issue": "2025098",
      "to_issue": "2026146",
      "draws": 200,
      "method": "expanding window; ssq-v2 scored generation (phase-1 proven optimum example; lex phase skipped for backtest speed); variants share one prepare per target",
      "results": {
       "v2": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.115,
           0.0656
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.07,
           0.0594
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "C": {
          "avg_red_hits": [
           1.19,
           0.0589
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "D": {
          "avg_red_hits": [
           1.07,
           0.0631
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.445,
         0.109
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.315,
        "share_distinct_eq_20": 0.74
       },
       "V22": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.015,
           0.0618
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.05,
           0.0154
          ]
         },
         "B": {
          "avg_red_hits": [
           1.065,
           0.0596
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "C": {
          "avg_red_hits": [
           1.19,
           0.0585
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "D": {
          "avg_red_hits": [
           1.06,
           0.0603
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.33,
         0.0872
        ],
        "blue_hits_total": 48,
        "any_prize_total": 52,
        "avg_distinct_reds": 22,
        "share_distinct_eq_20": 0.0,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            -0.1,
            0.0745
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0087
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.01
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            -0.01,
            0.0283
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          -0.115,
          0.0782
         ],
         "total_red_hits_diff_z": -1.471
        }
       },
       "VC30": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.115,
           0.0656
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.07,
           0.0594
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "C": {
          "avg_red_hits": [
           1.19,
           0.0589
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "D": {
          "avg_red_hits": [
           1.07,
           0.0631
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.445,
         0.109
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.315,
        "share_distinct_eq_20": 0.74,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VB18": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.115,
           0.0656
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.07,
           0.0594
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "C": {
          "avg_red_hits": [
           1.19,
           0.0589
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "D": {
          "avg_red_hits": [
           1.07,
           0.0631
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.445,
         0.109
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.315,
        "share_distinct_eq_20": 0.74,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VD1": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.115,
           0.0656
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.07,
           0.0594
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "C": {
          "avg_red_hits": [
           1.19,
           0.0589
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "D": {
          "avg_red_hits": [
           1.07,
           0.0631
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.445,
         0.109
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.315,
        "share_distinct_eq_20": 0.74,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VBLUE": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.115,
           0.0656
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.07,
           0.0594
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "C": {
          "avg_red_hits": [
           1.19,
           0.0589
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "D": {
          "avg_red_hits": [
           1.07,
           0.0631
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.445,
         0.109
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.315,
        "share_distinct_eq_20": 0.74,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VDISP": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.1,
           0.0596
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.065,
           0.0583
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "C": {
          "avg_red_hits": [
           1.185,
           0.0579
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0624
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.425,
         0.104
        ],
        "blue_hits_total": 48,
        "any_prize_total": 53,
        "avg_distinct_reds": 20.35,
        "share_distinct_eq_20": 0.71,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            -0.015,
            0.0455
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0194
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0229
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0.005,
            0.0287
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          -0.02,
          0.06
         ],
         "total_red_hits_diff_z": -0.333
        }
       }
      },
      "v2_repetition": {
       "pairs": 199,
       "same_set_as_prev": {
        "A": 0.4121,
        "B": 0.2513,
        "C": 0.4171,
        "D": 0.5829
       }
      },
      "multiple_testing": {
       "n_variants": 7,
       "required_z": 2.690109527158866,
       "best_variant_z": 0,
       "best_verdict": {
        "z": 0.0,
        "n_variants": 7,
        "required_z": 2.69,
        "p_value": 1.0,
        "adjusted_p": 1.0,
        "passes_corrected_bar": false,
        "passes_naive_bar": false
       },
       "per_variant_verdicts": {
        "V22": {
         "z": -1.471,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 0.14129111687235718,
         "adjusted_p": 0.6557121559415879,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VC30": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VB18": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VD1": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VBLUE": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VDISP": {
         "z": -0.333,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 0.7391342831550041,
         "adjusted_p": 0.999917791059148,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        }
       },
       "note": "N=7（現行 v2 + 6 個變體 V22/VC30/VB18/VD1/VBLUE/VDISP）；改善要算超出噪音，配對 z 必須 ≥ max(2, Bonferroni(7))。VC30/VB18/VD1/VBLUE 喺200期內從未改變任何號碼（差異0）；V22 配對紅球總差 −0.115±0.078（z −1.471）；VDISP −0.020±0.060（z −0.333）。最佳變體原始 z 為0（無變體有正改善），未超出噪音（已計多重測試修正）。"
      },
      "interpretation": "v2 現行200期：每期四注紅球4.445（SE 0.109，理論4.3636）、藍球合計48（理論50.0）、任意獎級合計54（理論53.7）、distinct平均20.315（=20佔74%）。V22 將 distinct 升至22.0（構造性覆蓋分散），但配對紅球差 −0.115±0.078、任意獎級52對54，未超出噪音；VC30/VB18/VD1/VBLUE 從未改變號碼；VDISP 差異 −0.020±0.060。六個變體均無超出噪音嘅改善（已計多重測試修正），唔包裝成優化。v2 相鄰期重複率 A41%/B25%/C42%/D58% 屬已知性格，distinct 貼近下限20 屬預期，記錄供深檢視。"
     }
    },
    "data_integrity": {
     "draws": 3543,
     "latest_issue": "2026146",
     "red_chi_square_df32": 46.67,
     "blue_chi_square_df15": 8.18,
     "sources_agree": true,
     "note": "三個第三方來源對期號/日期/號碼完全一致；官方 cwl.gov.cn 仍被网宿云封鎖，一二等獎注數/金額、銷量、獎池未核實（本期無獎級唔影響計分）；26145 官方補核同樣仍封鎖（見 review_26145.official_recheck_2026_12_20）。玩法/獎級規則未見變化；派獎（六等翻番等）只適用單票≥¥20，紙上每注¥2唔合資格，計分按基本獎級。"
    },
    "alternative_directions": "檢視過 distinct≥22、C 門檻1.30、B 遺漏門檻1.8、D 熱門度≤1、C 藍球近50≥5、跨期分散六個方向：回測均未顯示超出噪音改善（已計多重測試修正）。任何替代方向只影響結構紀律/分獎風險/覆蓋分散，唔提高中獎概率；證據未達門檻，唔提出換方向。"
   },
   "structural_conclusion": "四組全部通過 ssq-v2 定義並證明為全球最高分（distinct 20 貼下限屬 v2 已知性格）；v2 首期紅球5對理論4.3636（z +0.367），總累計18對17.4544（z +0.157），喺噪音範圍；200期六變體配對回測（N=7，修正門檻見 multiple_testing）無超出噪音改善。無需改方向。",
   "direction_change": "none",
   "margin_precision_correction_2026_12_21": {
    "corrected_at": "2026-12-21T09:58:00+08:00",
    "reason": "2026-12-21 debug: structural_inspection.definition_compliance prose margins were computed from rounded averages (B +3.078, C +2.469). Exact integer-sum margins on the 3,542-draw baseline: B avg omission 56/6 - 1.6*(129/33) = +3.079 (3.078788); C avg last50 83/6 - 1.25*(300/33) = +2.470 (2.469697). Original prose preserved unchanged above; private tool and public site already render the exact values. Compliance verdicts, hits, cumulative and 26147 picks unaffected.",
    "exact_margins": {
     "B": "+3.079",
     "C": "+2.470"
    },
    "original_prose_preserved": true
   },
   "sets_detail": {
    "A": {
     "score": 0.2881,
     "red_rank": 1,
     "candidate_count": 148748,
     "strategy_alone_top": {
      "reds": [
       7,
       8,
       14,
       17,
       27,
       30
      ],
      "blue": 15,
      "score": 0.2881
     },
     "cross_set_cost": 0.0,
     "metrics": {
      "sum": 103,
      "odd": 3,
      "zones": [
       2,
       2,
       2
      ],
      "span": 23,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 2,
      "overall_avg_red_omission": 3.909,
      "red_omission_top8_count": 1,
      "avg_red_last50": 9.333,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 2,
      "blue_omission": 14,
      "blue_last50": 2,
      "popularity_score": 4,
      "reds_ge_27": 2,
      "reds_gt_31": 0
     },
     "blue_avg_omission": 15.062,
     "blue_omission_p75": 21
    },
    "B": {
     "score": 31.1568,
     "red_rank": 1,
     "candidate_count": 38694,
     "strategy_alone_top": {
      "reds": [
       2,
       11,
       19,
       25,
       26,
       29
      ],
      "blue": 7,
      "score": 31.1568
     },
     "cross_set_cost": 0.0,
     "metrics": {
      "sum": 112,
      "odd": 4,
      "zones": [
       2,
       1,
       3
      ],
      "span": 27,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 9.333,
      "overall_avg_red_omission": 3.909,
      "red_omission_top8_count": 6,
      "avg_red_last50": 8.667,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 1,
      "blue_omission": 47,
      "blue_last50": 1,
      "popularity_score": 1,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     },
     "blue_avg_omission": 15.062,
     "blue_omission_p75": 21
    },
    "C": {
     "score": 46.1288,
     "red_rank": 2,
     "candidate_count": 18453,
     "strategy_alone_top": {
      "reds": [
       4,
       10,
       14,
       22,
       26,
       30
      ],
      "blue": 12,
      "score": 46.1393
     },
     "cross_set_cost": 0.0104,
     "metrics": {
      "sum": 105,
      "odd": 1,
      "zones": [
       2,
       2,
       2
      ],
      "span": 26,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 2,
      "overall_avg_red_omission": 3.909,
      "red_omission_top8_count": 1,
      "avg_red_last50": 13.833,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 6,
      "blue_omission": 8,
      "blue_last50": 6,
      "popularity_score": 1,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     },
     "blue_avg_omission": 15.062,
     "blue_omission_p75": 21
    },
    "D": {
     "score": 6.0128,
     "red_rank": 4,
     "candidate_count": 282673,
     "strategy_alone_top": {
      "reds": [
       1,
       14,
       27,
       29,
       31,
       33
      ],
      "blue": 1,
      "score": 6.0229
     },
     "cross_set_cost": 0.0102,
     "metrics": {
      "sum": 124,
      "odd": 6,
      "zones": [
       2,
       0,
       4
      ],
      "span": 32,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 3.333,
      "overall_avg_red_omission": 3.909,
      "red_omission_top8_count": 1,
      "avg_red_last50": 8.167,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 0,
      "blue_omission": 4,
      "blue_last50": 1,
      "popularity_score": 0,
      "reds_ge_27": 4,
      "reds_gt_31": 1
     },
     "blue_avg_omission": 15.062,
     "blue_omission_p75": 21
    }
   },
   "sets_detail_backfill_2026_12_21": "用戶 2026-12-21 批准「覆盤保留排名解釋」後回填：以 3,542 期基準（至 26145）重跑 engine_ssq_scored.make_sets_scored，生成四組同 26146 已發推介逐號一致、score/red_rank/strategy_alone_top/cross_set_cost/metrics 同 generation_26146 逐項一致、candidate_counts 同 generation_26146.search 一致，先寫入 sets_detail（含生成時藍球門檻 blue_avg_omission/blue_omission_p75）。原有欄位（results/cumulative/definition_checks/structural_inspection 等）冇改動。",
   "official_recheck_2026_12_22": {
    "checked_at": "2026-12-22T21:41:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/"
    ],
    "note": "等候重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，26148 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2026_12_24": {
    "checked_at": "2026-12-24T21:46:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，26149 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2026_12_27": {
    "checked_at": "2026-12-27T21:42:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，26150 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2026_12_29": {
    "checked_at": "2026-12-29T21:42:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，26151 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2026_12_31": {
    "checked_at": "2026-12-31T21:43:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，27001 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "prize_verification_2027_01_01": {
    "verified_at": "2027-01-01T10:25:00+08:00",
    "level": "已補齊（官方渠道＋多來源一致）",
    "draw_date": "2026-12-20",
    "reds": [
     2,
     11,
     13,
     15,
     25,
     31
    ],
    "blue": 14,
    "sales_cny": 409698840,
    "pool_cny": 1336836809,
    "first_prize": {
     "count": 5,
     "amount_cny": 10000000
    },
    "second_prize": {
     "count": 123,
     "amount_cny": 280519
    },
    "second_prize_special": null,
    "official_announcement_url": "https://www.cwl.gov.cn/c/2026/12/20/676996.shtml",
    "official_announcement_direct_read": false,
    "official_announcement_block": "cwl.gov.cn 2027-01-01 再試仍 HTTP 403（网宿云安全平台封鎖）",
    "sources": [
     {
      "name": "杭州福彩官方開獎列表",
      "url": "https://www.hzfucai.net/kjgg/ssq",
      "covers": "期號/日期/紅藍號碼/銷量/一二三等獎注數，逐期連結 cwl.gov.cn 官方公告"
     },
     {
      "name": "500.com datachart",
      "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
      "covers": "獎池/一二等獎注數金額/銷量（第三方）"
     },
     {
      "name": "樂彩網 17500.cn",
      "url": "https://www.17500.cn/kj/detail-ssq-202626146.html",
      "covers": "投注總額/獎池/各獎級注數金額（第三方）"
     }
    ],
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2027_01_01": {
    "checked_at": "2027-01-01T10:25:00+08:00",
    "official_status": "cwl_blocked_403_filled_via_official_channels_and_multi_source",
    "note": "按用戶 2027-01-01 要求：官方封鎖就聯網搜尋其他可靠來源補齊，標明來源同核實程度，唔留空白。詳見 prize_verification_2027_01_01。",
    "scoring_changed": false,
    "cumulative_changed": false
   }
  },
  {
   "issue": "26147",
   "issue_full": "2026147",
   "draw_date": "2026-12-22",
   "reviewed_at": "2026-12-22T21:52:00+08:00",
   "framework_version": "ssq-v2",
   "winning_reds": [
    9,
    10,
    17,
    19,
    29,
    33
   ],
   "winning_blue": 12,
   "sources": [
    {
     "name": "500.com datachart",
     "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
     "reds": [
      9,
      10,
      17,
      19,
      29,
      33
     ],
     "blue": 12,
     "date": "2026-12-22",
     "prize_fields": "獎池/一二等獎注數金額/總投注額均為0（21:40 HKT 查核時未更新）"
    },
    {
     "name": "樂彩網 17500.cn",
     "url": "https://www.17500.cn/kj/list-ssq.html",
     "issue": "2026147",
     "reds": [
      9,
      10,
      17,
      19,
      29,
      33
     ],
     "blue": 12,
     "date": "2026-12-22",
     "prize_fields": "投注額0、獎池0（未公布）"
    },
    {
     "name": "中國福利彩票 cwl.gov.cn（官方，優先）",
     "url": "https://www.cwl.gov.cn/",
     "status": "被网宿云安全平台封鎖（首頁只顯示「网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...」，等候重載、更換瀏覽環境後仍同一封鎖頁），未能取得官方公告對照；待封鎖解除後覆核"
    }
   ],
   "sources_agree": true,
   "official_first_second_prize": "已補齊（官方渠道＋多來源一致）（2027-01-01 補核）：一等獎 10 注 × ¥6,977,421；二等獎 212 注 × ¥116,593；二等獎特別獎派送已於 26145 期結束，本期無；銷量 ¥388,564,464；獎池 ¥1,341,215,901。來源：期號/日期/紅藍號碼/銷量/一二三等獎注數經杭州福彩官方開獎列表核實（https://www.hzfucai.net/kjgg/ssq，該列表逐期連結中國福利彩票官方公告）；一二等獎單注金額同獎池確切數字由 500.com datachart 同樂彩網 17500.cn 兩個獨立來源一致提供，屬多來源一致嘅第三方數據，唔冒充官方直讀。中國福利彩票官網 cwl.gov.cn 官方公告（https://www.cwl.gov.cn/c/2026/12/22/677310.shtml）2027-01-01 再試仍被网宿云安全平台封鎖（HTTP 403），未能直讀；號碼、計分同累計不變。之後每期覆盤先試官網，封鎖就用杭州福彩官方列表＋多來源一致第三方數據補齊並標明來源，唔再留空白。",
   "results": {
    "A": {
     "reds": [
      1,
      7,
      17,
      18,
      26,
      32
     ],
     "blue": 15,
     "matched_reds": [
      17
     ],
     "red_hits": 1,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "B": {
     "reds": [
      8,
      16,
      19,
      24,
      26,
      29
     ],
     "blue": 7,
     "matched_reds": [
      19,
      29
     ],
     "red_hits": 2,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "C": {
     "reds": [
      4,
      10,
      13,
      14,
      22,
      30
     ],
     "blue": 12,
     "matched_reds": [
      10
     ],
     "red_hits": 1,
     "blue_hit": true,
     "prize": "六等獎",
     "fixed_prize_cny": 5,
     "floating_prize_cny": null
    },
    "D": {
     "reds": [
      1,
      14,
      27,
      29,
      31,
      33
     ],
     "blue": 1,
     "matched_reds": [
      29,
      33
     ],
     "red_hits": 2,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    }
   },
   "cumulative": {
    "issues_reviewed": 5,
    "tickets": 20,
    "total_red_hits": 24,
    "blue_hits": 1,
    "any_prize_tickets": 1
   },
   "theory_expectation": {
    "total_red_hits_20_tickets": 21.818,
    "blue_hits_20_tickets": 1.25,
    "any_prize_20_tickets": 1.342,
    "total_red_hits_4_tickets": 4.3636,
    "blue_hits_4_tickets": 0.25,
    "any_prize_4_tickets": 0.2684
   },
   "reproducibility": {
    "method": "deterministic-rerun (v2, no seed)",
    "identical": true,
    "matches_issued_26147": true,
    "gen_seconds": [
     2.7,
     0.4
    ],
    "optimality": {
     "total_scaled_exact": 140246058,
     "optimal_red_total_scaled": 113864880,
     "blue_total_scaled": 26381178,
     "match": true,
     "candidate_counts": {
      "A": 148748,
      "B": 22423,
      "C": 14728,
      "D": 282673
     },
     "cross_set_cost_scaled": 26400,
     "search_nodes": 40,
     "detail": "總分等於分支定界證明嘅全球最高（total_scaled_exact = optimal_red_total_scaled + blue_total_scaled），同分字典序由phase2保證，每組strategy_pass通過"
    }
   },
   "definition_checks": {
    "A": {
     "pass": true,
     "metrics": {
      "sum": 101,
      "odd": 3,
      "zones": [
       2,
       2,
       2
      ],
      "span": 31,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 4.667,
      "overall_avg_red_omission": 3.667,
      "red_omission_top8_count": 1,
      "avg_red_last50": 8.333,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 1,
      "blue_omission": 15,
      "blue_last50": 2,
      "popularity_score": 2,
      "reds_ge_27": 1,
      "reds_gt_31": 1
     }
    },
    "B": {
     "pass": true,
     "metrics": {
      "sum": 122,
      "odd": 2,
      "zones": [
       1,
       2,
       3
      ],
      "span": 21,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 8.333,
      "overall_avg_red_omission": 3.667,
      "red_omission_top8_count": 6,
      "avg_red_last50": 7.833,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 1,
      "blue_omission": 48,
      "blue_last50": 1,
      "popularity_score": 1,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     }
    },
    "C": {
     "pass": true,
     "metrics": {
      "sum": 93,
      "odd": 1,
      "zones": [
       2,
       3,
       1
      ],
      "span": 26,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 1,
      "overall_avg_red_omission": 3.667,
      "red_omission_top8_count": 0,
      "avg_red_last50": 13.667,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 6,
      "blue_omission": 9,
      "blue_last50": 6,
      "popularity_score": 2,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     }
    },
    "D": {
     "pass": true,
     "metrics": {
      "sum": 135,
      "odd": 5,
      "zones": [
       1,
       1,
       4
      ],
      "span": 32,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 3.5,
      "overall_avg_red_omission": 3.667,
      "red_omission_top8_count": 1,
      "avg_red_last50": 9,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 1,
      "blue_omission": 5,
      "blue_last50": 1,
      "popularity_score": 0,
      "reds_ge_27": 4,
      "reds_gt_31": 1
     }
    }
   },
   "sets_detail": {
    "A": {
     "score": 0.2912,
     "red_rank": 8,
     "candidate_count": 148748,
     "strategy_alone_top": {
      "reds": [
       7,
       8,
       14,
       17,
       27,
       30
      ],
      "blue": 15,
      "score": 0.3067
     },
     "cross_set_cost": 0.0155,
     "metrics": {
      "sum": 101,
      "odd": 3,
      "zones": [
       2,
       2,
       2
      ],
      "span": 31,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 4.667,
      "overall_avg_red_omission": 3.667,
      "red_omission_top8_count": 1,
      "avg_red_last50": 8.333,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 1,
      "blue_omission": 15,
      "blue_last50": 2,
      "popularity_score": 2,
      "reds_ge_27": 1,
      "reds_gt_31": 1
     },
     "blue_avg_omission": 15.875,
     "blue_omission_p75": 22
    },
    "B": {
     "score": 30.3584,
     "red_rank": 1,
     "candidate_count": 22423,
     "strategy_alone_top": {
      "reds": [
       8,
       16,
       19,
       24,
       26,
       29
      ],
      "blue": 7,
      "score": 30.3584
     },
     "cross_set_cost": 0.0,
     "metrics": {
      "sum": 122,
      "odd": 2,
      "zones": [
       1,
       2,
       3
      ],
      "span": 21,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 8.333,
      "overall_avg_red_omission": 3.667,
      "red_omission_top8_count": 6,
      "avg_red_last50": 7.833,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 1,
      "blue_omission": 48,
      "blue_last50": 1,
      "popularity_score": 1,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     },
     "blue_avg_omission": 15.875,
     "blue_omission_p75": 22
    },
    "C": {
     "score": 45.7942,
     "red_rank": 1,
     "candidate_count": 14728,
     "strategy_alone_top": {
      "reds": [
       4,
       10,
       13,
       14,
       22,
       30
      ],
      "blue": 12,
      "score": 45.7942
     },
     "cross_set_cost": 0.0,
     "metrics": {
      "sum": 93,
      "odd": 1,
      "zones": [
       2,
       3,
       1
      ],
      "span": 26,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 1,
      "overall_avg_red_omission": 3.667,
      "red_omission_top8_count": 0,
      "avg_red_last50": 13.667,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 6,
      "blue_omission": 9,
      "blue_last50": 6,
      "popularity_score": 2,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     },
     "blue_avg_omission": 15.875,
     "blue_omission_p75": 22
    },
    "D": {
     "score": 6.0228,
     "red_rank": 1,
     "candidate_count": 282673,
     "strategy_alone_top": {
      "reds": [
       1,
       14,
       27,
       29,
       31,
       33
      ],
      "blue": 1,
      "score": 6.0228
     },
     "cross_set_cost": 0.0,
     "metrics": {
      "sum": 135,
      "odd": 5,
      "zones": [
       1,
       1,
       4
      ],
      "span": 32,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 3.5,
      "overall_avg_red_omission": 3.667,
      "red_omission_top8_count": 1,
      "avg_red_last50": 9,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 1,
      "blue_omission": 5,
      "blue_last50": 1,
      "popularity_score": 0,
      "reds_ge_27": 4,
      "reds_gt_31": 1
     },
     "blue_avg_omission": 15.875,
     "blue_omission_p75": 22
    }
   },
   "structural_inspection": {
    "definition_compliance": {
     "A": "通過：奇數3（=3）、和值101（85–120，距最近邊界16）、三區2/2/2、跨度31（≥18，+13）、連號對1（≤1）、藍球15遺漏15（≤19.875，餘量4.875）",
     "B": "通過：平均遺漏8.333（門檻5.867，精確邊際+2.467）、遺漏Top8有6個（≥2）、三區1/2/3、無三連、藍球07遺漏48（≥第75百分位22）",
     "C": "通過：平均近50 13.667（門檻11.364，精確邊際+2.303）、近50 Top10有6個（≥2）、三區2/3/1、無三連、藍球12近50有6次（≥4）",
     "D": "通過：熱門度0（≤2，餘量2）、連號對1（≤1）、≥27紅球4個、>31紅球1個、藍球01非熱門且非上期藍球14",
     "cross_set": "通過（貼下限）：distinct紅球20（下限20）、distinct藍球4、最大兩兩重疊1（≤1）",
     "optimality": "通過：重跑 make_sets_scored 兩次逐字相同並同已發出號碼一致；總分82.4666等於分支定界證明嘅全球最高（total_scaled_exact 140,246,058 = 紅球最優113,864,880 + 藍球最優26,381,178），同分字典序正確，每組 strategy_pass 通過，唔屬實現錯誤",
     "exact_margins": {
      "B_sum_omission": 50,
      "total_omission": 121,
      "B_margin_exact": 2.466666666666667,
      "B_margin_3dp": 2.467,
      "C_sum_last50": 82,
      "total_last50": 300,
      "C_margin_exact": 2.303030303030303,
      "C_margin_3dp": 2.303,
      "blue_avg_omission": 15.875,
      "blue_omission_p75": 22
     }
    },
    "cumulative_vs_theory": {
     "by_version": {
      "ssq-v1": {
       "per_strategy": {
        "A": {
         "tickets": 3,
         "red_hits": 1,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": -1.512,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        },
        "B": {
         "tickets": 3,
         "red_hits": 4,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": 0.484,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        },
        "C": {
         "tickets": 3,
         "red_hits": 4,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": 0.484,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        },
        "D": {
         "tickets": 3,
         "red_hits": 4,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": 0.484,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        }
       },
       "total": {
        "tickets": 12,
        "red_hits": 13,
        "theory_red_hits": 13.0908,
        "se_red_total": 3.0061,
        "z_red": -0.03,
        "blue_hits": 0,
        "theory_blue": 0.75,
        "se_blue": 0.8385,
        "z_blue": -0.894,
        "any_prize": 0,
        "theory_any_prize": 0.8052,
        "se_any_prize": 0.8667,
        "z_any_prize": -0.929
       }
      },
      "ssq-v2": {
       "per_strategy": {
        "A": {
         "tickets": 2,
         "red_hits": 1,
         "theory_red_hits": 2.1818,
         "se_total_red": 1.2273,
         "z_red": -0.963,
         "blue_hits": 0,
         "theory_blue": 0.125,
         "se_blue": 0.3423,
         "z_blue": -0.365,
         "any_prize": 0,
         "theory_any_prize": 0.1342,
         "se_any_prize": 0.3538,
         "z_any_prize": -0.379
        },
        "B": {
         "tickets": 2,
         "red_hits": 5,
         "theory_red_hits": 2.1818,
         "se_total_red": 1.2273,
         "z_red": 2.296,
         "blue_hits": 0,
         "theory_blue": 0.125,
         "se_blue": 0.3423,
         "z_blue": -0.365,
         "any_prize": 0,
         "theory_any_prize": 0.1342,
         "se_any_prize": 0.3538,
         "z_any_prize": -0.379
        },
        "C": {
         "tickets": 2,
         "red_hits": 2,
         "theory_red_hits": 2.1818,
         "se_total_red": 1.2273,
         "z_red": -0.148,
         "blue_hits": 1,
         "theory_blue": 0.125,
         "se_blue": 0.3423,
         "z_blue": 2.556,
         "any_prize": 1,
         "theory_any_prize": 0.1342,
         "se_any_prize": 0.3538,
         "z_any_prize": 2.447
        },
        "D": {
         "tickets": 2,
         "red_hits": 3,
         "theory_red_hits": 2.1818,
         "se_total_red": 1.2273,
         "z_red": 0.667,
         "blue_hits": 0,
         "theory_blue": 0.125,
         "se_blue": 0.3423,
         "z_blue": -0.365,
         "any_prize": 0,
         "theory_any_prize": 0.1342,
         "se_any_prize": 0.3538,
         "z_any_prize": -0.379
        }
       },
       "total": {
        "tickets": 8,
        "red_hits": 11,
        "theory_red_hits": 8.7272,
        "se_red_total": 2.4545,
        "z_red": 0.926,
        "blue_hits": 1,
        "theory_blue": 0.5,
        "se_blue": 0.6847,
        "z_blue": 0.73,
        "any_prize": 1,
        "theory_any_prize": 0.5368,
        "se_any_prize": 0.7077,
        "z_any_prize": 0.655
       }
      },
      "total": {
       "per_strategy": {
        "A": {
         "tickets": 5,
         "red_hits": 2,
         "theory_red_hits": 5.4545,
         "se_total_red": 1.9405,
         "z_red": -1.78,
         "blue_hits": 0,
         "theory_blue": 0.3125,
         "se_blue": 0.5413,
         "z_blue": -0.577,
         "any_prize": 0,
         "theory_any_prize": 0.3355,
         "se_any_prize": 0.5595,
         "z_any_prize": -0.6
        },
        "B": {
         "tickets": 5,
         "red_hits": 9,
         "theory_red_hits": 5.4545,
         "se_total_red": 1.9405,
         "z_red": 1.827,
         "blue_hits": 0,
         "theory_blue": 0.3125,
         "se_blue": 0.5413,
         "z_blue": -0.577,
         "any_prize": 0,
         "theory_any_prize": 0.3355,
         "se_any_prize": 0.5595,
         "z_any_prize": -0.6
        },
        "C": {
         "tickets": 5,
         "red_hits": 6,
         "theory_red_hits": 5.4545,
         "se_total_red": 1.9405,
         "z_red": 0.281,
         "blue_hits": 1,
         "theory_blue": 0.3125,
         "se_blue": 0.5413,
         "z_blue": 1.27,
         "any_prize": 1,
         "theory_any_prize": 0.3355,
         "se_any_prize": 0.5595,
         "z_any_prize": 1.188
        },
        "D": {
         "tickets": 5,
         "red_hits": 7,
         "theory_red_hits": 5.4545,
         "se_total_red": 1.9405,
         "z_red": 0.796,
         "blue_hits": 0,
         "theory_blue": 0.3125,
         "se_blue": 0.5413,
         "z_blue": -0.577,
         "any_prize": 0,
         "theory_any_prize": 0.3355,
         "se_any_prize": 0.5595,
         "z_any_prize": -0.6
        }
       },
       "total": {
        "tickets": 20,
        "red_hits": 24,
        "theory_red_hits": 21.818,
        "se_red_total": 3.8809,
        "z_red": 0.562,
        "blue_hits": 1,
        "theory_blue": 1.25,
        "se_blue": 1.0825,
        "z_blue": -0.231,
        "any_prize": 1,
        "theory_any_prize": 1.342,
        "se_any_prize": 1.1189,
        "z_any_prize": -0.306
       }
      }
     },
     "method_note": "紅球標準誤以單注超幾何標準差0.8678按獨立近似合成；四組同場開獎且兩兩重疊≤1，注間相關性令實際標準誤略有偏差。v2 只有2期（8注），逐組 z 只作噪音範圍參考，單期唔觸發改方向",
     "interpretation": "本期四注紅球6對理論4.3636、藍球1對0.25、任意獎級1對0.2684。v2 累計（2期8注）：紅球11對8.7272（z +0.926）、藍球1對0.5（z +0.73）、任意獎級1對0.5368（z +0.655）。總累計（v1+v2，5期20注）：紅球24對21.818（z +0.562）、藍球1對1.25（z -0.231）、任意獎級1對1.342（z -0.306），全部喺噪音範圍，無持續偏離證據。"
    },
    "variant_backtests": {
     "window_200_v2": {
      "from_issue": "2025099",
      "to_issue": "2026147",
      "draws": 200,
      "method": "expanding window; ssq-v2 scored generation (phase-1 proven optimum example; lex phase skipped for backtest speed); variants share one prepare per target",
      "results": {
       "v2": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.11,
           0.0655
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.07,
           0.0594
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.195,
           0.0586
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.45,
         0.1093
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.315,
        "share_distinct_eq_20": 0.74
       },
       "V22": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.015,
           0.0618
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.05,
           0.0154
          ]
         },
         "B": {
          "avg_red_hits": [
           1.065,
           0.0596
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.195,
           0.0582
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.06,
           0.0603
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.335,
         0.0873
        ],
        "blue_hits_total": 48,
        "any_prize_total": 52,
        "avg_distinct_reds": 22,
        "share_distinct_eq_20": 0.0,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            -0.095,
            0.074
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0087
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.01
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            -0.015,
            0.0278
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          -0.115,
          0.0782
         ],
         "total_red_hits_diff_z": -1.471
        }
       },
       "VC30": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.11,
           0.0655
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.07,
           0.0594
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.195,
           0.0586
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.45,
         0.1093
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.315,
        "share_distinct_eq_20": 0.74,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VB18": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.11,
           0.0655
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.07,
           0.0594
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.195,
           0.0586
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.45,
         0.1093
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.315,
        "share_distinct_eq_20": 0.74,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VD1": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.11,
           0.0655
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.07,
           0.0594
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.195,
           0.0586
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.45,
         0.1093
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.315,
        "share_distinct_eq_20": 0.74,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VBLUE": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.11,
           0.0655
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.07,
           0.0594
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.195,
           0.0586
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.45,
         0.1093
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.315,
        "share_distinct_eq_20": 0.74,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VDISP": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.09,
           0.0592
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.065,
           0.0583
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.19,
           0.0576
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.085,
           0.0624
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.43,
         0.1043
        ],
        "blue_hits_total": 48,
        "any_prize_total": 53,
        "avg_distinct_reds": 20.35,
        "share_distinct_eq_20": 0.71,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            -0.02,
            0.0453
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0194
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0229
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0.01,
            0.0283
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          -0.02,
          0.06
         ],
         "total_red_hits_diff_z": -0.333
        }
       }
      },
      "v2_repetition": {
       "pairs": 199,
       "same_set_as_prev": {
        "A": 0.4121,
        "B": 0.2513,
        "C": 0.4171,
        "D": 0.5779
       }
      },
      "multiple_testing": {
       "n_variants": 7,
       "required_z": 2.690109527158866,
       "best_variant_z": 0,
       "best_verdict": {
        "z": 0.0,
        "n_variants": 7,
        "required_z": 2.69,
        "p_value": 1.0,
        "adjusted_p": 1.0,
        "passes_corrected_bar": false,
        "passes_naive_bar": false
       },
       "per_variant_verdicts": {
        "V22": {
         "z": -1.471,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 0.14129111687235718,
         "adjusted_p": 0.6557121559415879,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VC30": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VB18": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VD1": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VBLUE": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VDISP": {
         "z": -0.333,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 0.7391342831550041,
         "adjusted_p": 0.999917791059148,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        }
       },
       "note": "N=7（現行 v2 + 6 個變體 V22/VC30/VB18/VD1/VBLUE/VDISP）；改善要算超出噪音，配對 z 必須 ≥ max(2, Bonferroni(7))=2.690109527158866。配對紅球總差：V22 -0.115±0.078（z -1.471）；VC30 +0.000±0.000（z +0.000）；VB18 +0.000±0.000（z +0.000）；VD1 +0.000±0.000（z +0.000）；VBLUE +0.000±0.000（z +0.000）；VDISP -0.020±0.060（z -0.333）。最佳變體原始 z +0.000，未超出噪音（已計多重測試修正）。"
      },
      "interpretation": "v2 現行200期：每期四注紅球4.45（SE 0.1093，理論4.3636）、藍球合計48（理論50.0）、任意獎級合計54（理論53.7）、distinct平均20.315（=20佔74%）。六個變體均無超出噪音嘅改善（已計多重測試修正），唔包裝成優化。v2 相鄰期重複率屬已知性格，distinct 貼近下限20 屬預期，記錄供深檢視。"
     }
    },
    "data_integrity": {
     "draws": 3544,
     "latest_issue": "2026147",
     "red_chi_square_df32": 46.54,
     "blue_chi_square_df15": 8.26,
     "sources_agree": true,
     "note": "兩個第三方來源對期號/日期/號碼完全一致；官方 cwl.gov.cn 仍被网宿云封鎖，2026145/2026146/2026147 一二等獎注數/金額、銷量、獎池官方數字未核實（本期六等固定獎唔受影響）；26145/26146 第三方數字已記錄於各自覆盤，唔冒充官方。玩法/獎級規則未見變化；派獎只適用單票≥¥20，紙上每注¥2唔合資格，計分按基本獎級。"
    },
    "alternative_directions": "檢視過 distinct≥22、C 門檻1.30、B 遺漏門檻1.8、D 熱門度≤1、C 藍球近50≥5、跨期分散六個方向：回測均未顯示超出噪音改善（已計多重測試修正）。任何替代方向只影響結構紀律/分獎風險/覆蓋分散，唔提高中獎概率；證據未達門檻，唔提出換方向。"
   },
   "structural_conclusion": "四組全部通過 ssq-v2 定義並證明為全球最高分（distinct 20 貼下限屬 v2 已知性格；B 精確邊際+2.467、C +2.303）；v2 累計紅球11對理論8.7272（z +0.926），總累計24對21.818（z +0.562），喺噪音範圍；200期六變體配對回測（N=7，修正門檻 z≥2.690109527158866，最佳原始 z +0.000）無超出噪音改善。無需改方向。",
   "direction_change": "none",
   "official_recheck_2026_12_24": {
    "checked_at": "2026-12-24T21:46:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，26149 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2026_12_27": {
    "checked_at": "2026-12-27T21:42:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，26150 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2026_12_29": {
    "checked_at": "2026-12-29T21:42:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，26151 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2026_12_31": {
    "checked_at": "2026-12-31T21:43:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，27001 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "prize_verification_2027_01_01": {
    "verified_at": "2027-01-01T10:25:00+08:00",
    "level": "已補齊（官方渠道＋多來源一致）",
    "draw_date": "2026-12-22",
    "reds": [
     9,
     10,
     17,
     19,
     29,
     33
    ],
    "blue": 12,
    "sales_cny": 388564464,
    "pool_cny": 1341215901,
    "first_prize": {
     "count": 10,
     "amount_cny": 6977421
    },
    "second_prize": {
     "count": 212,
     "amount_cny": 116593
    },
    "second_prize_special": null,
    "official_announcement_url": "https://www.cwl.gov.cn/c/2026/12/22/677310.shtml",
    "official_announcement_direct_read": false,
    "official_announcement_block": "cwl.gov.cn 2027-01-01 再試仍 HTTP 403（网宿云安全平台封鎖）",
    "sources": [
     {
      "name": "杭州福彩官方開獎列表",
      "url": "https://www.hzfucai.net/kjgg/ssq",
      "covers": "期號/日期/紅藍號碼/銷量/一二三等獎注數，逐期連結 cwl.gov.cn 官方公告"
     },
     {
      "name": "500.com datachart",
      "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
      "covers": "獎池/一二等獎注數金額/銷量（第三方）"
     },
     {
      "name": "樂彩網 17500.cn",
      "url": "https://www.17500.cn/kj/detail-ssq-202626147.html",
      "covers": "投注總額/獎池/各獎級注數金額（第三方）"
     }
    ],
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2027_01_01": {
    "checked_at": "2027-01-01T10:25:00+08:00",
    "official_status": "cwl_blocked_403_filled_via_official_channels_and_multi_source",
    "note": "按用戶 2027-01-01 要求：官方封鎖就聯網搜尋其他可靠來源補齊，標明來源同核實程度，唔留空白。詳見 prize_verification_2027_01_01。",
    "scoring_changed": false,
    "cumulative_changed": false
   }
  },
  {
   "issue": "26148",
   "issue_full": "2026148",
   "draw_date": "2026-12-24",
   "reviewed_at": "2026-12-24T21:52:00+08:00",
   "framework_version": "ssq-v2",
   "winning_reds": [
    4,
    13,
    19,
    22,
    23,
    29
   ],
   "winning_blue": 13,
   "sources": [
    {
     "name": "500.com datachart",
     "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
     "reds": [
      4,
      13,
      19,
      22,
      23,
      29
     ],
     "blue": 13,
     "date": "2026-12-24",
     "prize_fields": "獎池/一二等獎注數金額/總投注額均為0（21:40 HKT 查核時未更新）"
    },
    {
     "name": "樂彩網 17500.cn",
     "url": "https://www.17500.cn/kj/list-ssq.html",
     "detail_url": "https://www.17500.cn/kj/detail-ssq-2026148.html",
     "issue": "2026148",
     "reds": [
      4,
      13,
      19,
      22,
      23,
      29
     ],
     "blue": 13,
     "date": "2026-12-24",
     "prize_fields": "投注總額0、獎池滾存0、一二等獎注數/金額未顯示（只更新號碼，未更新金額/獎級）"
    },
    {
     "name": "中國福利彩票 cwl.gov.cn（官方，優先）",
     "url": "https://www.cwl.gov.cn/",
     "status": "被网宿云安全平台封鎖（首頁同 https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/ 均只顯示「网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...」，等候、重載、更換瀏覽環境後仍同一封鎖頁），未能取得官方公告對照；待封鎖解除後覆核"
    }
   ],
   "sources_agree": true,
   "official_first_second_prize": "已補齊（官方渠道＋多來源一致）（2027-01-01 補核）：一等獎 8 注 × ¥7,678,942；二等獎 114 注 × ¥234,994；二等獎特別獎派送已於 26145 期結束，本期無；銷量 ¥393,009,186；獎池 ¥1,360,152,636。來源：期號/日期/紅藍號碼/銷量/一二三等獎注數經杭州福彩官方開獎列表核實（https://www.hzfucai.net/kjgg/ssq，該列表逐期連結中國福利彩票官方公告）；一二等獎單注金額同獎池確切數字由 500.com datachart 同樂彩網 17500.cn 兩個獨立來源一致提供，屬多來源一致嘅第三方數據，唔冒充官方直讀。中國福利彩票官網 cwl.gov.cn 官方公告（https://www.cwl.gov.cn/c/2026/12/24/677624.shtml）2027-01-01 再試仍被网宿云安全平台封鎖（HTTP 403），未能直讀；號碼、計分同累計不變。之後每期覆盤先試官網，封鎖就用杭州福彩官方列表＋多來源一致第三方數據補齊並標明來源，唔再留空白。",
   "results": {
    "A": {
     "reds": [
      1,
      7,
      17,
      18,
      26,
      32
     ],
     "blue": 15,
     "matched_reds": [],
     "red_hits": 0,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "B": {
     "reds": [
      6,
      8,
      16,
      23,
      24,
      26
     ],
     "blue": 7,
     "matched_reds": [
      23
     ],
     "red_hits": 1,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "C": {
     "reds": [
      4,
      10,
      13,
      14,
      22,
      30
     ],
     "blue": 12,
     "matched_reds": [
      4,
      13,
      22
     ],
     "red_hits": 3,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "D": {
     "reds": [
      1,
      14,
      27,
      29,
      31,
      33
     ],
     "blue": 1,
     "matched_reds": [
      29
     ],
     "red_hits": 1,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    }
   },
   "cumulative": {
    "issues_reviewed": 6,
    "tickets": 24,
    "total_red_hits": 29,
    "blue_hits": 1,
    "any_prize_tickets": 1
   },
   "theory_expectation": {
    "total_red_hits_24_tickets": 26.1816,
    "blue_hits_24_tickets": 1.5,
    "any_prize_24_tickets": 1.6104,
    "total_red_hits_4_tickets": 4.3636,
    "blue_hits_4_tickets": 0.25,
    "any_prize_4_tickets": 0.2684
   },
   "reproducibility": {
    "method": "deterministic-rerun (v2, no seed)",
    "identical": true,
    "matches_issued_26148": true,
    "gen_seconds": [
     3.0,
     0.4
    ],
    "optimality": {
     "total_scaled_exact": 143005728,
     "optimal_red_total_scaled": 114469440,
     "blue_total_scaled": 28536288,
     "match": true,
     "candidate_counts": {
      "A": 148748,
      "B": 30408,
      "C": 11968,
      "D": 282673
     },
     "cross_set_cost_scaled": 27360,
     "search_nodes": 299,
     "detail": "總分等於分支定界證明嘅全球最高（total_scaled_exact = optimal_red_total_scaled + blue_total_scaled），同分字典序由phase2保證，每組strategy_pass通過"
    }
   },
   "definition_checks": {
    "A": {
     "pass": true,
     "metrics": {
      "sum": 101,
      "odd": 3,
      "zones": [
       2,
       2,
       2
      ],
      "span": 31,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 5,
      "overall_avg_red_omission": 3.667,
      "red_omission_top8_count": 2,
      "avg_red_last50": 8.333,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 0,
      "blue_omission": 16,
      "blue_last50": 2,
      "popularity_score": 2,
      "reds_ge_27": 1,
      "reds_gt_31": 1
     }
    },
    "B": {
     "pass": true,
     "metrics": {
      "sum": 103,
      "odd": 1,
      "zones": [
       2,
       1,
       3
      ],
      "span": 20,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 8.667,
      "overall_avg_red_omission": 3.667,
      "red_omission_top8_count": 6,
      "avg_red_last50": 7,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 0,
      "blue_omission": 49,
      "blue_last50": 1,
      "popularity_score": 4,
      "reds_ge_27": 0,
      "reds_gt_31": 0
     }
    },
    "C": {
     "pass": true,
     "metrics": {
      "sum": 93,
      "odd": 1,
      "zones": [
       2,
       3,
       1
      ],
      "span": 26,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 1.667,
      "overall_avg_red_omission": 3.667,
      "red_omission_top8_count": 0,
      "avg_red_last50": 13.667,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 6,
      "blue_omission": 0,
      "blue_last50": 7,
      "popularity_score": 2,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     }
    },
    "D": {
     "pass": true,
     "metrics": {
      "sum": 135,
      "odd": 5,
      "zones": [
       1,
       1,
       4
      ],
      "span": 32,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 1.833,
      "overall_avg_red_omission": 3.667,
      "red_omission_top8_count": 0,
      "avg_red_last50": 9.167,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 1,
      "blue_omission": 6,
      "blue_last50": 1,
      "popularity_score": 0,
      "reds_ge_27": 4,
      "reds_gt_31": 1
     }
    }
   },
   "sets_detail": {
    "A": {
     "score": 0.3536,
     "red_rank": 8,
     "candidate_count": 148748,
     "strategy_alone_top": {
      "reds": [
       7,
       8,
       14,
       17,
       27,
       30
      ],
      "blue": 15,
      "score": 0.3691
     },
     "cross_set_cost": 0.0155,
     "metrics": {
      "sum": 101,
      "odd": 3,
      "zones": [
       2,
       2,
       2
      ],
      "span": 31,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 5,
      "overall_avg_red_omission": 3.667,
      "red_omission_top8_count": 2,
      "avg_red_last50": 8.333,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 0,
      "blue_omission": 16,
      "blue_last50": 2,
      "popularity_score": 2,
      "reds_ge_27": 1,
      "reds_gt_31": 1
     },
     "blue_avg_omission": 16.25,
     "blue_omission_p75": 23
    },
    "B": {
     "score": 30.895,
     "red_rank": 2,
     "candidate_count": 30408,
     "strategy_alone_top": {
      "reds": [
       8,
       16,
       18,
       23,
       24,
       26
      ],
      "blue": 7,
      "score": 30.8956
     },
     "cross_set_cost": 0.0006,
     "metrics": {
      "sum": 103,
      "odd": 1,
      "zones": [
       2,
       1,
       3
      ],
      "span": 20,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 8.667,
      "overall_avg_red_omission": 3.667,
      "red_omission_top8_count": 6,
      "avg_red_last50": 7,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 0,
      "blue_omission": 49,
      "blue_last50": 1,
      "popularity_score": 4,
      "reds_ge_27": 0,
      "reds_gt_31": 0
     },
     "blue_avg_omission": 16.25,
     "blue_omission_p75": 23
    },
    "C": {
     "score": 46.7941,
     "red_rank": 1,
     "candidate_count": 11968,
     "strategy_alone_top": {
      "reds": [
       4,
       10,
       13,
       14,
       22,
       30
      ],
      "blue": 12,
      "score": 46.7941
     },
     "cross_set_cost": 0.0,
     "metrics": {
      "sum": 93,
      "odd": 1,
      "zones": [
       2,
       3,
       1
      ],
      "span": 26,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 1.667,
      "overall_avg_red_omission": 3.667,
      "red_omission_top8_count": 0,
      "avg_red_last50": 13.667,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 6,
      "blue_omission": 0,
      "blue_last50": 7,
      "popularity_score": 2,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     },
     "blue_avg_omission": 16.25,
     "blue_omission_p75": 23
    },
    "D": {
     "score": 6.023,
     "red_rank": 1,
     "candidate_count": 282673,
     "strategy_alone_top": {
      "reds": [
       1,
       14,
       27,
       29,
       31,
       33
      ],
      "blue": 1,
      "score": 6.023
     },
     "cross_set_cost": 0.0,
     "metrics": {
      "sum": 135,
      "odd": 5,
      "zones": [
       1,
       1,
       4
      ],
      "span": 32,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 1.833,
      "overall_avg_red_omission": 3.667,
      "red_omission_top8_count": 0,
      "avg_red_last50": 9.167,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 1,
      "blue_omission": 6,
      "blue_last50": 1,
      "popularity_score": 0,
      "reds_ge_27": 4,
      "reds_gt_31": 1
     },
     "blue_avg_omission": 16.25,
     "blue_omission_p75": 23
    }
   },
   "structural_inspection": {
    "definition_compliance": {
     "A": "通過：奇數3（=3）、和值101（85–120，距最近邊界16）、三區2/2/2、跨度31（≥18，+13）、連號對1（≤1）、藍球15遺漏16（≤20.25，餘量4.25）",
     "B": "通過：平均遺漏8.667（門檻5.867，精確邊際+2.800）、遺漏Top8有6個（≥2）、三區2/1/3、無三連、藍球07遺漏49（≥第75百分位23）",
     "C": "通過：平均近50 13.667（門檻11.364，精確邊際+2.303）、近50 Top10有6個（≥2）、三區2/3/1、無三連、藍球12近50有7次（≥4）",
     "D": "通過：熱門度0（≤2，餘量2）、連號對0（≤1）、≥27紅球4個、>31紅球1個、藍球01非熱門且非上期藍球12",
     "cross_set": "通過：distinct紅球21（下限20）、distinct藍球4、最大兩兩重疊1（≤1）",
     "optimality": "通過：重跑 make_sets_scored 兩次逐字相同並同已發出號碼一致；總分84.0656等於分支定界證明嘅全球最高（total_scaled_exact 143,005,728 = 紅球最優114,469,440 + 藍球最優28,536,288），同分字典序正確，每組 strategy_pass 通過，唔屬實現錯誤",
     "exact_margins": {
      "B_sum_omission": 52,
      "total_omission": 121,
      "B_margin_exact": 2.8,
      "B_margin_3dp": 2.8,
      "C_sum_last50": 82,
      "total_last50": 300,
      "C_margin_exact": 2.303030303030303,
      "C_margin_3dp": 2.303,
      "blue_avg_omission": 16.25,
      "blue_omission_p75": 23
     }
    },
    "cumulative_vs_theory": {
     "by_version": {
      "ssq-v1": {
       "per_strategy": {
        "A": {
         "tickets": 3,
         "red_hits": 1,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": -1.512,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        },
        "B": {
         "tickets": 3,
         "red_hits": 4,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": 0.484,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        },
        "C": {
         "tickets": 3,
         "red_hits": 4,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": 0.484,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        },
        "D": {
         "tickets": 3,
         "red_hits": 4,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": 0.484,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        }
       },
       "total": {
        "tickets": 12,
        "red_hits": 13,
        "theory_red_hits": 13.0908,
        "se_red_total": 3.0061,
        "z_red": -0.03,
        "blue_hits": 0,
        "theory_blue": 0.75,
        "se_blue": 0.8385,
        "z_blue": -0.894,
        "any_prize": 0,
        "theory_any_prize": 0.8052,
        "se_any_prize": 0.8667,
        "z_any_prize": -0.929
       }
      },
      "ssq-v2": {
       "per_strategy": {
        "A": {
         "tickets": 3,
         "red_hits": 1,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": -1.512,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        },
        "B": {
         "tickets": 3,
         "red_hits": 6,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": 1.814,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        },
        "C": {
         "tickets": 3,
         "red_hits": 5,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": 1.149,
         "blue_hits": 1,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": 1.938,
         "any_prize": 1,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": 1.843
        },
        "D": {
         "tickets": 3,
         "red_hits": 4,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": 0.484,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        }
       },
       "total": {
        "tickets": 12,
        "red_hits": 16,
        "theory_red_hits": 13.0908,
        "se_red_total": 3.0061,
        "z_red": 0.968,
        "blue_hits": 1,
        "theory_blue": 0.75,
        "se_blue": 0.8385,
        "z_blue": 0.298,
        "any_prize": 1,
        "theory_any_prize": 0.8052,
        "se_any_prize": 0.8667,
        "z_any_prize": 0.225
       }
      },
      "total": {
       "per_strategy": {
        "A": {
         "tickets": 6,
         "red_hits": 2,
         "theory_red_hits": 6.5454,
         "se_total_red": 2.1257,
         "z_red": -2.138,
         "blue_hits": 0,
         "theory_blue": 0.375,
         "se_blue": 0.5929,
         "z_blue": -0.632,
         "any_prize": 0,
         "theory_any_prize": 0.4026,
         "se_any_prize": 0.6129,
         "z_any_prize": -0.657
        },
        "B": {
         "tickets": 6,
         "red_hits": 10,
         "theory_red_hits": 6.5454,
         "se_total_red": 2.1257,
         "z_red": 1.625,
         "blue_hits": 0,
         "theory_blue": 0.375,
         "se_blue": 0.5929,
         "z_blue": -0.632,
         "any_prize": 0,
         "theory_any_prize": 0.4026,
         "se_any_prize": 0.6129,
         "z_any_prize": -0.657
        },
        "C": {
         "tickets": 6,
         "red_hits": 9,
         "theory_red_hits": 6.5454,
         "se_total_red": 2.1257,
         "z_red": 1.155,
         "blue_hits": 1,
         "theory_blue": 0.375,
         "se_blue": 0.5929,
         "z_blue": 1.054,
         "any_prize": 1,
         "theory_any_prize": 0.4026,
         "se_any_prize": 0.6129,
         "z_any_prize": 0.975
        },
        "D": {
         "tickets": 6,
         "red_hits": 8,
         "theory_red_hits": 6.5454,
         "se_total_red": 2.1257,
         "z_red": 0.684,
         "blue_hits": 0,
         "theory_blue": 0.375,
         "se_blue": 0.5929,
         "z_blue": -0.632,
         "any_prize": 0,
         "theory_any_prize": 0.4026,
         "se_any_prize": 0.6129,
         "z_any_prize": -0.657
        }
       },
       "total": {
        "tickets": 24,
        "red_hits": 29,
        "theory_red_hits": 26.1816,
        "se_red_total": 4.2513,
        "z_red": 0.663,
        "blue_hits": 1,
        "theory_blue": 1.5,
        "se_blue": 1.1859,
        "z_blue": -0.422,
        "any_prize": 1,
        "theory_any_prize": 1.6104,
        "se_any_prize": 1.2257,
        "z_any_prize": -0.498
       }
      }
     },
     "method_note": "紅球標準誤以單注超幾何標準差0.8678按獨立近似合成；四組同場開獎且兩兩重疊≤1，注間相關性令實際標準誤略有偏差。v2 只有3期（12注），逐組 z 只作噪音範圍參考，單期唔觸發改方向",
     "interpretation": "本期四注紅球5對理論4.3636、藍球0對0.25、任意獎級0對0.2684。v1 累計（3期12注）：紅球13對13.0908、藍球0對0.75、任意獎級0對0.8052。v2 累計（3期12注）：紅球16對13.0908（z +0.968）、藍球1對0.75（z +0.298）、任意獎級1對0.8052（z +0.225）。總累計（v1+v2，6期24注）：紅球29對26.1816（z +0.663）、藍球1對1.5（z -0.422）、任意獎級1對1.6104（z -0.498），全部喺噪音範圍，無持續偏離證據。"
    },
    "variant_backtests": {
     "window_200_v2": {
      "from_issue": "2025100",
      "to_issue": "2026148",
      "draws": 200,
      "method": "expanding window; ssq-v2 scored generation (phase-1 proven optimum example; lex phase skipped for backtest speed); variants share one prepare per target",
      "results": {
       "v2": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.105,
           0.0657
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.075,
           0.0591
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.205,
           0.0593
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.46,
         0.1091
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.32,
        "share_distinct_eq_20": 0.735
       },
       "V22": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.01,
           0.062
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.05,
           0.0154
          ]
         },
         "B": {
          "avg_red_hits": [
           1.07,
           0.0594
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.205,
           0.0589
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.06,
           0.0603
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.345,
         0.0871
        ],
        "blue_hits_total": 48,
        "any_prize_total": 52,
        "avg_distinct_reds": 22,
        "share_distinct_eq_20": 0.0,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            -0.095,
            0.074
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0087
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.01
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            -0.015,
            0.0278
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          -0.115,
          0.0782
         ],
         "total_red_hits_diff_z": -1.471
        }
       },
       "VC30": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.105,
           0.0657
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.075,
           0.0591
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.205,
           0.0593
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.46,
         0.1091
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.32,
        "share_distinct_eq_20": 0.735,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VB18": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.105,
           0.0657
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.075,
           0.0591
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.205,
           0.0593
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.46,
         0.1091
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.32,
        "share_distinct_eq_20": 0.735,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VD1": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.105,
           0.0657
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.075,
           0.0591
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.205,
           0.0593
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.46,
         0.1091
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.32,
        "share_distinct_eq_20": 0.735,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VBLUE": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.105,
           0.0657
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.075,
           0.0591
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.205,
           0.0593
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.46,
         0.1091
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.32,
        "share_distinct_eq_20": 0.735,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VDISP": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.08,
           0.0597
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.07,
           0.0581
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.2,
           0.0583
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.09,
           0.0625
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.44,
         0.1046
        ],
        "blue_hits_total": 48,
        "any_prize_total": 53,
        "avg_distinct_reds": 20.35,
        "share_distinct_eq_20": 0.71,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            -0.025,
            0.045
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0194
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0229
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0.015,
            0.0287
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          -0.02,
          0.06
         ],
         "total_red_hits_diff_z": -0.333
        }
       }
      },
      "v2_repetition": {
       "pairs": 199,
       "same_set_as_prev": {
        "A": 0.4121,
        "B": 0.2462,
        "C": 0.4171,
        "D": 0.5779
       }
      },
      "multiple_testing": {
       "n_variants": 7,
       "required_z": 2.690109527158866,
       "best_variant_z": 0,
       "best_verdict": {
        "z": 0.0,
        "n_variants": 7,
        "required_z": 2.69,
        "p_value": 1.0,
        "adjusted_p": 1.0,
        "passes_corrected_bar": false,
        "passes_naive_bar": false
       },
       "per_variant_verdicts": {
        "V22": {
         "z": -1.471,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 0.14129111687235718,
         "adjusted_p": 0.6557121559415879,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VC30": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VB18": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VD1": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VBLUE": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VDISP": {
         "z": -0.333,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 0.7391342831550041,
         "adjusted_p": 0.999917791059148,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        }
       },
       "note": "N=7（現行 v2 + 6 個變體 V22/VC30/VB18/VD1/VBLUE/VDISP）；改善要算超出噪音，配對 z 必須 ≥ max(2, Bonferroni(7))=2.690109527158866。配對紅球總差：V22 -0.115±0.078（z -1.471）；VC30 +0.000±0.000（z +0.000）；VB18 +0.000±0.000（z +0.000）；VD1 +0.000±0.000（z +0.000）；VBLUE +0.000±0.000（z +0.000）；VDISP -0.020±0.060（z -0.333）。最佳變體原始 z +0.000，未超出噪音（已計多重測試修正）。"
      },
      "interpretation": "v2 現行200期：每期四注紅球4.46（SE 0.1091，理論4.3636）、藍球合計48（理論50.0）、任意獎級合計54（理論53.7）、distinct平均20.32（=20佔74%）。六個變體均無超出噪音嘅改善（已計多重測試修正），唔包裝成優化。v2 相鄰期重複率屬已知性格，distinct 貼近下限20 屬預期，記錄供深檢視。"
     }
    },
    "data_integrity": {
     "draws": 3545,
     "latest_issue": "2026148",
     "red_chi_square_df32": 46.42,
     "blue_chi_square_df15": 8.11,
     "sources_agree": true,
     "note": "兩個第三方來源對期號/日期/號碼完全一致；官方 cwl.gov.cn 仍被网宿云封鎖，2026143/2026145/2026146/2026147/2026148 一二等獎注數/金額、銷量、獎池官方數字未核實（2026144 已官方核實，唔再試；本期無獎級，計分唔受影響）；第三方數字已記錄於各自覆盤，唔冒充官方。玩法/獎級規則未見變化；派獎只適用單票≥¥20，紙上每注¥2唔合資格，計分按基本獎級。"
    },
    "alternative_directions": "檢視過 distinct≥22、C 門檻1.30、B 遺漏門檻1.8、D 熱門度≤1、C 藍球近50≥5、跨期分散六個方向：回測均未顯示超出噪音改善（已計多重測試修正）。任何替代方向只影響結構紀律/分獎風險/覆蓋分散，唔提高中獎概率；證據未達門檻，唔提出換方向。"
   },
   "structural_conclusion": "四組全部通過 ssq-v2 定義並證明為全球最高分（distinct 21；B 精確邊際+2.800、C +2.303）；v2 累計紅球16對理論13.0908（z +0.968），總累計29對26.1816（z +0.663），喺噪音範圍；200期六變體配對回測（N=7，修正門檻 z≥2.690109527158866，最佳原始 z +0.000）無超出噪音改善。無需改方向。",
   "direction_change": "none",
   "official_recheck_2026_12_27": {
    "checked_at": "2026-12-27T21:42:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，26150 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2026_12_29": {
    "checked_at": "2026-12-29T21:42:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，26151 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2026_12_31": {
    "checked_at": "2026-12-31T21:43:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，27001 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "prize_verification_2027_01_01": {
    "verified_at": "2027-01-01T10:25:00+08:00",
    "level": "已補齊（官方渠道＋多來源一致）",
    "draw_date": "2026-12-24",
    "reds": [
     4,
     13,
     19,
     22,
     23,
     29
    ],
    "blue": 13,
    "sales_cny": 393009186,
    "pool_cny": 1360152636,
    "first_prize": {
     "count": 8,
     "amount_cny": 7678942
    },
    "second_prize": {
     "count": 114,
     "amount_cny": 234994
    },
    "second_prize_special": null,
    "official_announcement_url": "https://www.cwl.gov.cn/c/2026/12/24/677624.shtml",
    "official_announcement_direct_read": false,
    "official_announcement_block": "cwl.gov.cn 2027-01-01 再試仍 HTTP 403（网宿云安全平台封鎖）",
    "sources": [
     {
      "name": "杭州福彩官方開獎列表",
      "url": "https://www.hzfucai.net/kjgg/ssq",
      "covers": "期號/日期/紅藍號碼/銷量/一二三等獎注數，逐期連結 cwl.gov.cn 官方公告"
     },
     {
      "name": "500.com datachart",
      "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
      "covers": "獎池/一二等獎注數金額/銷量（第三方）"
     },
     {
      "name": "樂彩網 17500.cn",
      "url": "https://www.17500.cn/kj/detail-ssq-202626148.html",
      "covers": "投注總額/獎池/各獎級注數金額（第三方）"
     }
    ],
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2027_01_01": {
    "checked_at": "2027-01-01T10:25:00+08:00",
    "official_status": "cwl_blocked_403_filled_via_official_channels_and_multi_source",
    "note": "按用戶 2027-01-01 要求：官方封鎖就聯網搜尋其他可靠來源補齊，標明來源同核實程度，唔留空白。詳見 prize_verification_2027_01_01。",
    "scoring_changed": false,
    "cumulative_changed": false
   }
  },
  {
   "issue": "26149",
   "issue_full": "2026149",
   "draw_date": "2026-12-27",
   "reviewed_at": "2026-12-27T21:52:00+08:00",
   "framework_version": "ssq-v2",
   "winning_reds": [
    2,
    6,
    17,
    19,
    24,
    27
   ],
   "winning_blue": 12,
   "sources": [
    {
     "name": "500.com datachart",
     "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
     "reds": [
      2,
      6,
      17,
      19,
      24,
      27
     ],
     "blue": 12,
     "date": "2026-12-27",
     "prize_fields": "獎池/一二等獎注數金額/總投注額均為0（21:40 HKT 查核時未更新）"
    },
    {
     "name": "樂彩網 17500.cn",
     "url": "https://www.17500.cn/kj/list-ssq.html",
     "detail_url": "https://www.17500.cn/kj/detail-ssq-2026149.html",
     "issue": "2026149",
     "reds": [
      2,
      6,
      17,
      19,
      24,
      27
     ],
     "blue": 12,
     "date": "2026-12-27",
     "prize_fields": "投注總額0、獎池滾存0、一二等獎注數/金額未顯示（只更新號碼，未更新金額/獎級）"
    },
    {
     "name": "中國福利彩票 cwl.gov.cn（官方，優先）",
     "url": "https://www.cwl.gov.cn/",
     "status": "被网宿云安全平台封鎖（首頁同 https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/ 均只顯示「网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...」，等候、重載、更換瀏覽環境後仍同一封鎖頁），未能取得官方公告對照；待封鎖解除後覆核"
    }
   ],
   "sources_agree": true,
   "official_first_second_prize": "已補齊（官方渠道＋多來源一致）（2027-01-01 補核）：一等獎 10 注 × ¥7,543,526；二等獎 123 注 × ¥258,488；二等獎特別獎派送已於 26145 期結束，本期無；銷量 ¥415,619,752；獎池 ¥1,380,099,608。來源：期號/日期/紅藍號碼/銷量/一二三等獎注數經杭州福彩官方開獎列表核實（https://www.hzfucai.net/kjgg/ssq，該列表逐期連結中國福利彩票官方公告）；一二等獎單注金額同獎池確切數字由 500.com datachart 同樂彩網 17500.cn 兩個獨立來源一致提供，屬多來源一致嘅第三方數據，唔冒充官方直讀。中國福利彩票官網 cwl.gov.cn 官方公告（https://www.cwl.gov.cn/c/2026/12/27/677843.shtml）2027-01-01 再試仍被网宿云安全平台封鎖（HTTP 403），未能直讀；號碼、計分同累計不變。之後每期覆盤先試官網，封鎖就用杭州福彩官方列表＋多來源一致第三方數據補齊並標明來源，唔再留空白。",
   "results": {
    "A": {
     "reds": [
      1,
      7,
      18,
      22,
      23,
      32
     ],
     "blue": 11,
     "matched_reds": [],
     "red_hits": 0,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "B": {
     "reds": [
      6,
      8,
      16,
      18,
      24,
      26
     ],
     "blue": 7,
     "matched_reds": [
      6,
      24
     ],
     "red_hits": 2,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "C": {
     "reds": [
      4,
      10,
      13,
      14,
      22,
      30
     ],
     "blue": 12,
     "matched_reds": [],
     "red_hits": 0,
     "blue_hit": true,
     "prize": "六等獎",
     "fixed_prize_cny": 5,
     "floating_prize_cny": null
    },
    "D": {
     "reds": [
      1,
      14,
      27,
      29,
      31,
      33
     ],
     "blue": 1,
     "matched_reds": [
      27
     ],
     "red_hits": 1,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    }
   },
   "cumulative": {
    "issues_reviewed": 7,
    "tickets": 28,
    "total_red_hits": 32,
    "blue_hits": 2,
    "any_prize_tickets": 2
   },
   "theory_expectation": {
    "total_red_hits_28_tickets": 30.5452,
    "blue_hits_28_tickets": 1.75,
    "any_prize_28_tickets": 1.8788,
    "total_red_hits_4_tickets": 4.3636,
    "blue_hits_4_tickets": 0.25,
    "any_prize_4_tickets": 0.2684
   },
   "reproducibility": {
    "method": "deterministic-rerun (v2, no seed)",
    "identical": true,
    "matches_issued_26149": true,
    "gen_seconds": [
     2.6,
     0.4
    ],
    "optimality": {
     "total_scaled_exact": 145933545,
     "optimal_red_total_scaled": 117059520,
     "blue_total_scaled": 28874025,
     "match": true,
     "candidate_counts": {
      "A": 148748,
      "B": 28401,
      "C": 15724,
      "D": 282673
     },
     "cross_set_cost_scaled": 32160,
     "search_nodes": 47,
     "detail": "總分等於分支定界證明嘅全球最高（total_scaled_exact = optimal_red_total_scaled + blue_total_scaled），同分字典序由phase2保證，每組strategy_pass通過"
    }
   },
   "definition_checks": {
    "A": {
     "pass": true,
     "metrics": {
      "sum": 103,
      "odd": 3,
      "zones": [
       2,
       2,
       2
      ],
      "span": 31,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 3.667,
      "overall_avg_red_omission": 4.091,
      "red_omission_top8_count": 1,
      "avg_red_last50": 8.5,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 1,
      "blue_omission": 16,
      "blue_last50": 5,
      "popularity_score": 2,
      "reds_ge_27": 1,
      "reds_gt_31": 1
     }
    },
    "B": {
     "pass": true,
     "metrics": {
      "sum": 98,
      "odd": 0,
      "zones": [
       2,
       2,
       2
      ],
      "span": 20,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 9.5,
      "overall_avg_red_omission": 4.091,
      "red_omission_top8_count": 6,
      "avg_red_last50": 6.833,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 0,
      "blue_omission": 50,
      "blue_last50": 0,
      "popularity_score": 5,
      "reds_ge_27": 0,
      "reds_gt_31": 0
     }
    },
    "C": {
     "pass": true,
     "metrics": {
      "sum": 93,
      "odd": 1,
      "zones": [
       2,
       3,
       1
      ],
      "span": 26,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 1.333,
      "overall_avg_red_omission": 4.091,
      "red_omission_top8_count": 0,
      "avg_red_last50": 14,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 6,
      "blue_omission": 1,
      "blue_last50": 7,
      "popularity_score": 2,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     }
    },
    "D": {
     "pass": true,
     "metrics": {
      "sum": 135,
      "odd": 5,
      "zones": [
       1,
       1,
       4
      ],
      "span": 32,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 2.667,
      "overall_avg_red_omission": 4.091,
      "red_omission_top8_count": 0,
      "avg_red_last50": 9.333,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 1,
      "blue_omission": 7,
      "blue_last50": 1,
      "popularity_score": 0,
      "reds_ge_27": 4,
      "reds_gt_31": 1
     }
    }
   },
   "sets_detail": {
    "A": {
     "score": 0.3438,
     "red_rank": 13,
     "candidate_count": 148748,
     "strategy_alone_top": {
      "reds": [
       7,
       8,
       14,
       17,
       27,
       30
      ],
      "blue": 11,
      "score": 0.3627
     },
     "cross_set_cost": 0.0189,
     "metrics": {
      "sum": 103,
      "odd": 3,
      "zones": [
       2,
       2,
       2
      ],
      "span": 31,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 3.667,
      "overall_avg_red_omission": 4.091,
      "red_omission_top8_count": 1,
      "avg_red_last50": 8.5,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 1,
      "blue_omission": 16,
      "blue_last50": 5,
      "popularity_score": 2,
      "reds_ge_27": 1,
      "reds_gt_31": 1
     },
     "blue_avg_omission": 16.312,
     "blue_omission_p75": 24
    },
    "B": {
     "score": 31.9344,
     "red_rank": 1,
     "candidate_count": 28401,
     "strategy_alone_top": {
      "reds": [
       6,
       8,
       16,
       18,
       24,
       26
      ],
      "blue": 7,
      "score": 31.9344
     },
     "cross_set_cost": 0.0,
     "metrics": {
      "sum": 98,
      "odd": 0,
      "zones": [
       2,
       2,
       2
      ],
      "span": 20,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 9.5,
      "overall_avg_red_omission": 4.091,
      "red_omission_top8_count": 6,
      "avg_red_last50": 6.833,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 0,
      "blue_omission": 50,
      "blue_last50": 0,
      "popularity_score": 5,
      "reds_ge_27": 0,
      "reds_gt_31": 0
     },
     "blue_avg_omission": 16.312,
     "blue_omission_p75": 24
    },
    "C": {
     "score": 47.4615,
     "red_rank": 1,
     "candidate_count": 15724,
     "strategy_alone_top": {
      "reds": [
       4,
       10,
       13,
       14,
       22,
       30
      ],
      "blue": 12,
      "score": 47.4615
     },
     "cross_set_cost": 0.0,
     "metrics": {
      "sum": 93,
      "odd": 1,
      "zones": [
       2,
       3,
       1
      ],
      "span": 26,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 1.333,
      "overall_avg_red_omission": 4.091,
      "red_omission_top8_count": 0,
      "avg_red_last50": 14,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 6,
      "blue_omission": 1,
      "blue_last50": 7,
      "popularity_score": 2,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     },
     "blue_avg_omission": 16.312,
     "blue_omission_p75": 24
    },
    "D": {
     "score": 6.0228,
     "red_rank": 1,
     "candidate_count": 282673,
     "strategy_alone_top": {
      "reds": [
       1,
       14,
       27,
       29,
       31,
       33
      ],
      "blue": 1,
      "score": 6.0228
     },
     "cross_set_cost": 0.0,
     "metrics": {
      "sum": 135,
      "odd": 5,
      "zones": [
       1,
       1,
       4
      ],
      "span": 32,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 2.667,
      "overall_avg_red_omission": 4.091,
      "red_omission_top8_count": 0,
      "avg_red_last50": 9.333,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 1,
      "blue_omission": 7,
      "blue_last50": 1,
      "popularity_score": 0,
      "reds_ge_27": 4,
      "reds_gt_31": 1
     },
     "blue_avg_omission": 16.312,
     "blue_omission_p75": 24
    }
   },
   "structural_inspection": {
    "definition_compliance": {
     "A": "通過：奇數3（=3）、和值103（85–120，距最近邊界17）、三區2/2/2、跨度31（≥18，+13）、連號對1（≤1）、藍球11遺漏16（≤20.312，餘量4.312）",
     "B": "通過：平均遺漏9.5（門檻6.545，精確邊際+2.955）、遺漏Top8有6個（≥2）、三區2/2/2、無三連、藍球07遺漏50（≥第75百分位24）",
     "C": "通過：平均近50 14（門檻11.364，精確邊際+2.636）、近50 Top10有6個（≥2）、三區2/3/1、無三連、藍球12近50有7次（≥4）",
     "D": "通過：熱門度0（≤2，餘量2）、連號對0（≤1）、≥27紅球4個、>31紅球1個、藍球01非熱門且非上期藍球13",
     "cross_set": "通過：distinct紅球20（下限20）、distinct藍球4、最大兩兩重疊1（≤1）",
     "optimality": "通過：重跑 make_sets_scored 兩次逐字相同並同已發出號碼一致；總分85.7625等於分支定界證明嘅全球最高（total_scaled_exact 145,933,545 = 紅球最優117,059,520 + 藍球最優28,874,025），同分字典序正確，每組 strategy_pass 通過，唔屬實現錯誤",
     "exact_margins": {
      "B_sum_omission": 57,
      "total_omission": 135,
      "B_margin_exact": 2.9545454545454546,
      "B_margin_3dp": 2.955,
      "C_sum_last50": 84,
      "total_last50": 300,
      "C_margin_exact": 2.6363636363636362,
      "C_margin_3dp": 2.636,
      "blue_avg_omission": 16.312,
      "blue_omission_p75": 24
     }
    },
    "cumulative_vs_theory": {
     "by_version": {
      "ssq-v1": {
       "per_strategy": {
        "A": {
         "tickets": 3,
         "red_hits": 1,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": -1.512,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        },
        "B": {
         "tickets": 3,
         "red_hits": 4,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": 0.484,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        },
        "C": {
         "tickets": 3,
         "red_hits": 4,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": 0.484,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        },
        "D": {
         "tickets": 3,
         "red_hits": 4,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": 0.484,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        }
       },
       "total": {
        "tickets": 12,
        "red_hits": 13,
        "theory_red_hits": 13.0908,
        "se_red_total": 3.0061,
        "z_red": -0.03,
        "blue_hits": 0,
        "theory_blue": 0.75,
        "se_blue": 0.8385,
        "z_blue": -0.894,
        "any_prize": 0,
        "theory_any_prize": 0.8052,
        "se_any_prize": 0.8667,
        "z_any_prize": -0.929
       }
      },
      "ssq-v2": {
       "per_strategy": {
        "A": {
         "tickets": 4,
         "red_hits": 1,
         "theory_red_hits": 4.3636,
         "se_total_red": 1.7356,
         "z_red": -1.938,
         "blue_hits": 0,
         "theory_blue": 0.25,
         "se_blue": 0.4841,
         "z_blue": -0.516,
         "any_prize": 0,
         "theory_any_prize": 0.2684,
         "se_any_prize": 0.5004,
         "z_any_prize": -0.536
        },
        "B": {
         "tickets": 4,
         "red_hits": 8,
         "theory_red_hits": 4.3636,
         "se_total_red": 1.7356,
         "z_red": 2.095,
         "blue_hits": 0,
         "theory_blue": 0.25,
         "se_blue": 0.4841,
         "z_blue": -0.516,
         "any_prize": 0,
         "theory_any_prize": 0.2684,
         "se_any_prize": 0.5004,
         "z_any_prize": -0.536
        },
        "C": {
         "tickets": 4,
         "red_hits": 5,
         "theory_red_hits": 4.3636,
         "se_total_red": 1.7356,
         "z_red": 0.367,
         "blue_hits": 2,
         "theory_blue": 0.25,
         "se_blue": 0.4841,
         "z_blue": 3.615,
         "any_prize": 2,
         "theory_any_prize": 0.2684,
         "se_any_prize": 0.5004,
         "z_any_prize": 3.46
        },
        "D": {
         "tickets": 4,
         "red_hits": 5,
         "theory_red_hits": 4.3636,
         "se_total_red": 1.7356,
         "z_red": 0.367,
         "blue_hits": 0,
         "theory_blue": 0.25,
         "se_blue": 0.4841,
         "z_blue": -0.516,
         "any_prize": 0,
         "theory_any_prize": 0.2684,
         "se_any_prize": 0.5004,
         "z_any_prize": -0.536
        }
       },
       "total": {
        "tickets": 16,
        "red_hits": 19,
        "theory_red_hits": 17.4544,
        "se_red_total": 3.4712,
        "z_red": 0.445,
        "blue_hits": 2,
        "theory_blue": 1.0,
        "se_blue": 0.9682,
        "z_blue": 1.033,
        "any_prize": 2,
        "theory_any_prize": 1.0736,
        "se_any_prize": 1.0008,
        "z_any_prize": 0.926
       }
      },
      "total": {
       "per_strategy": {
        "A": {
         "tickets": 7,
         "red_hits": 2,
         "theory_red_hits": 7.6363,
         "se_total_red": 2.296,
         "z_red": -2.455,
         "blue_hits": 0,
         "theory_blue": 0.4375,
         "se_blue": 0.6404,
         "z_blue": -0.683,
         "any_prize": 0,
         "theory_any_prize": 0.4697,
         "se_any_prize": 0.662,
         "z_any_prize": -0.71
        },
        "B": {
         "tickets": 7,
         "red_hits": 12,
         "theory_red_hits": 7.6363,
         "se_total_red": 2.296,
         "z_red": 1.901,
         "blue_hits": 0,
         "theory_blue": 0.4375,
         "se_blue": 0.6404,
         "z_blue": -0.683,
         "any_prize": 0,
         "theory_any_prize": 0.4697,
         "se_any_prize": 0.662,
         "z_any_prize": -0.71
        },
        "C": {
         "tickets": 7,
         "red_hits": 9,
         "theory_red_hits": 7.6363,
         "se_total_red": 2.296,
         "z_red": 0.594,
         "blue_hits": 2,
         "theory_blue": 0.4375,
         "se_blue": 0.6404,
         "z_blue": 2.44,
         "any_prize": 2,
         "theory_any_prize": 0.4697,
         "se_any_prize": 0.662,
         "z_any_prize": 2.312
        },
        "D": {
         "tickets": 7,
         "red_hits": 9,
         "theory_red_hits": 7.6363,
         "se_total_red": 2.296,
         "z_red": 0.594,
         "blue_hits": 0,
         "theory_blue": 0.4375,
         "se_blue": 0.6404,
         "z_blue": -0.683,
         "any_prize": 0,
         "theory_any_prize": 0.4697,
         "se_any_prize": 0.662,
         "z_any_prize": -0.71
        }
       },
       "total": {
        "tickets": 28,
        "red_hits": 32,
        "theory_red_hits": 30.5452,
        "se_red_total": 4.592,
        "z_red": 0.317,
        "blue_hits": 2,
        "theory_blue": 1.75,
        "se_blue": 1.2809,
        "z_blue": 0.195,
        "any_prize": 2,
        "theory_any_prize": 1.8788,
        "se_any_prize": 1.3239,
        "z_any_prize": 0.092
       }
      }
     },
     "method_note": "紅球標準誤以單注超幾何標準差0.8678按獨立近似合成；四組同場開獎且兩兩重疊≤1，注間相關性令實際標準誤略有偏差。v2 只有4期（16注），逐組 z 只作噪音範圍參考，單期唔觸發改方向",
     "interpretation": "本期四注紅球3對理論4.3636、藍球1對0.25、任意獎級1對0.2684。v1 累計（3期12注）：紅球13對13.0908、藍球0對0.75、任意獎級0對0.8052。v2 累計（4期16注）：紅球19對17.4544（z +0.445）、藍球2對1.0（z +1.033）、任意獎級2對1.0736（z +0.926）。總累計（v1+v2，7期28注）：紅球32對30.5452（z +0.317）、藍球2對1.75（z +0.195）、任意獎級2對1.8788（z +0.092），全部喺噪音範圍，無持續偏離證據。逐組小樣本 z（例如 C 藍球）只作噪音參考，唔觸發改方向。"
    },
    "variant_backtests": {
     "window_200_v2": {
      "from_issue": "2025101",
      "to_issue": "2026149",
      "draws": 200,
      "method": "expanding window; ssq-v2 scored generation (phase-1 proven optimum example; lex phase skipped for backtest speed); variants share one prepare per target",
      "results": {
       "v2": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.11,
           0.0655
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.08,
           0.0593
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.2,
           0.0596
          ],
          "blue_hit_rate": [
           0.07,
           0.018
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.465,
         0.1088
        ],
        "blue_hits_total": 49,
        "any_prize_total": 55,
        "avg_distinct_reds": 20.32,
        "share_distinct_eq_20": 0.735
       },
       "V22": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.02,
           0.062
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.05,
           0.0154
          ]
         },
         "B": {
          "avg_red_hits": [
           1.075,
           0.0596
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.2,
           0.0592
          ],
          "blue_hit_rate": [
           0.07,
           0.018
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         },
         "D": {
          "avg_red_hits": [
           1.06,
           0.0603
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.355,
         0.0869
        ],
        "blue_hits_total": 49,
        "any_prize_total": 53,
        "avg_distinct_reds": 22,
        "share_distinct_eq_20": 0.0,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            -0.09,
            0.0742
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0087
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.01
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            -0.015,
            0.0278
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          -0.11,
          0.0784
         ],
         "total_red_hits_diff_z": -1.403
        }
       },
       "VC30": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.11,
           0.0655
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.08,
           0.0593
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.2,
           0.0596
          ],
          "blue_hit_rate": [
           0.07,
           0.018
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.465,
         0.1088
        ],
        "blue_hits_total": 49,
        "any_prize_total": 55,
        "avg_distinct_reds": 20.32,
        "share_distinct_eq_20": 0.735,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VB18": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.11,
           0.0655
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.08,
           0.0593
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.2,
           0.0596
          ],
          "blue_hit_rate": [
           0.07,
           0.018
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.465,
         0.1088
        ],
        "blue_hits_total": 49,
        "any_prize_total": 55,
        "avg_distinct_reds": 20.32,
        "share_distinct_eq_20": 0.735,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VD1": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.11,
           0.0655
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.08,
           0.0593
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.2,
           0.0596
          ],
          "blue_hit_rate": [
           0.07,
           0.018
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.465,
         0.1088
        ],
        "blue_hits_total": 49,
        "any_prize_total": 55,
        "avg_distinct_reds": 20.32,
        "share_distinct_eq_20": 0.735,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VBLUE": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.11,
           0.0655
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.08,
           0.0593
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.2,
           0.0596
          ],
          "blue_hit_rate": [
           0.07,
           0.018
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.465,
         0.1088
        ],
        "blue_hits_total": 49,
        "any_prize_total": 55,
        "avg_distinct_reds": 20.32,
        "share_distinct_eq_20": 0.735,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VDISP": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.08,
           0.0597
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.075,
           0.0583
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.195,
           0.0586
          ],
          "blue_hit_rate": [
           0.07,
           0.018
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         },
         "D": {
          "avg_red_hits": [
           1.09,
           0.0625
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.44,
         0.1046
        ],
        "blue_hits_total": 49,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.35,
        "share_distinct_eq_20": 0.71,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            -0.03,
            0.0452
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0194
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0229
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0.015,
            0.0287
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          -0.025,
          0.0602
         ],
         "total_red_hits_diff_z": -0.415
        }
       }
      },
      "v2_repetition": {
       "pairs": 199,
       "same_set_as_prev": {
        "A": 0.4121,
        "B": 0.2462,
        "C": 0.4221,
        "D": 0.5779
       }
      },
      "multiple_testing": {
       "n_variants": 7,
       "required_z": 2.690109527158866,
       "best_variant_z": 0,
       "best_verdict": {
        "z": 0.0,
        "n_variants": 7,
        "required_z": 2.69,
        "p_value": 1.0,
        "adjusted_p": 1.0,
        "passes_corrected_bar": false,
        "passes_naive_bar": false
       },
       "per_variant_verdicts": {
        "V22": {
         "z": -1.403,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 0.16061683894468093,
         "adjusted_p": 0.7064231760417846,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VC30": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VB18": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VD1": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VBLUE": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VDISP": {
         "z": -0.415,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 0.6781419031236624,
         "adjusted_p": 0.9996421911542247,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        }
       },
       "note": "N=7（現行 v2 + 6 個變體 V22/VC30/VB18/VD1/VBLUE/VDISP）；改善要算超出噪音，配對 z 必須 ≥ max(2, Bonferroni(7))=2.690109527158866。配對紅球總差：V22 -0.110±0.078（z -1.403）；VC30 +0.000±0.000（z +0.000）；VB18 +0.000±0.000（z +0.000）；VD1 +0.000±0.000（z +0.000）；VBLUE +0.000±0.000（z +0.000）；VDISP -0.025±0.060（z -0.415）。最佳變體原始 z +0.000，未超出噪音（已計多重測試修正）。"
      },
      "interpretation": "v2 現行200期：每期四注紅球4.465（SE 0.1088，理論4.3636）、藍球合計49（理論50.0）、任意獎級合計55（理論53.7）、distinct平均20.32（=20佔74%）。六個變體均無超出噪音嘅改善（已計多重測試修正），唔包裝成優化。v2 相鄰期重複率屬已知性格，distinct 貼近下限20 屬預期，記錄供深檢視。"
     }
    },
    "data_integrity": {
     "draws": 3546,
     "latest_issue": "2026149",
     "red_chi_square_df32": 46.67,
     "blue_chi_square_df15": 8.2,
     "sources_agree": true,
     "note": "兩個第三方來源對期號/日期/號碼完全一致；官方 cwl.gov.cn 仍被网宿云封鎖，2026143/2026145/2026146/2026147/2026148/2026149 一二等獎注數/金額、銷量、獎池官方數字未核實（2026144 已官方核實，唔再試；本期六等獎為固定獎，計分唔受影響）；第三方數字已記錄於各自覆盤，唔冒充官方。玩法/獎級規則未見變化；派獎只適用單票≥¥20，紙上每注¥2唔合資格，計分按基本獎級。"
    },
    "alternative_directions": "檢視過 distinct≥22、C 門檻1.30、B 遺漏門檻1.8、D 熱門度≤1、C 藍球近50≥5、跨期分散六個方向：回測均未顯示超出噪音改善（已計多重測試修正）。任何替代方向只影響結構紀律/分獎風險/覆蓋分散，唔提高中獎概率；證據未達門檻，唔提出換方向。"
   },
   "structural_conclusion": "四組全部通過 ssq-v2 定義並證明為全球最高分（distinct 20（貼下限，v2 已知性格）；B 精確邊際+2.955、C +2.636）；v2 累計紅球19對理論17.4544（z +0.445），總累計32對30.5452（z +0.317），喺噪音範圍；200期六變體配對回測（N=7，修正門檻 z≥2.690109527158866，最佳原始 z +0.000）無超出噪音改善。無需改方向。",
   "direction_change": "none",
   "official_recheck_2026_12_29": {
    "checked_at": "2026-12-29T21:42:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，26151 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2026_12_31": {
    "checked_at": "2026-12-31T21:43:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，27001 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "prize_verification_2027_01_01": {
    "verified_at": "2027-01-01T10:25:00+08:00",
    "level": "已補齊（官方渠道＋多來源一致）",
    "draw_date": "2026-12-27",
    "reds": [
     2,
     6,
     17,
     19,
     24,
     27
    ],
    "blue": 12,
    "sales_cny": 415619752,
    "pool_cny": 1380099608,
    "first_prize": {
     "count": 10,
     "amount_cny": 7543526
    },
    "second_prize": {
     "count": 123,
     "amount_cny": 258488
    },
    "second_prize_special": null,
    "official_announcement_url": "https://www.cwl.gov.cn/c/2026/12/27/677843.shtml",
    "official_announcement_direct_read": false,
    "official_announcement_block": "cwl.gov.cn 2027-01-01 再試仍 HTTP 403（网宿云安全平台封鎖）",
    "sources": [
     {
      "name": "杭州福彩官方開獎列表",
      "url": "https://www.hzfucai.net/kjgg/ssq",
      "covers": "期號/日期/紅藍號碼/銷量/一二三等獎注數，逐期連結 cwl.gov.cn 官方公告"
     },
     {
      "name": "500.com datachart",
      "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
      "covers": "獎池/一二等獎注數金額/銷量（第三方）"
     },
     {
      "name": "樂彩網 17500.cn",
      "url": "https://www.17500.cn/kj/detail-ssq-202626149.html",
      "covers": "投注總額/獎池/各獎級注數金額（第三方）"
     }
    ],
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2027_01_01": {
    "checked_at": "2027-01-01T10:25:00+08:00",
    "official_status": "cwl_blocked_403_filled_via_official_channels_and_multi_source",
    "note": "按用戶 2027-01-01 要求：官方封鎖就聯網搜尋其他可靠來源補齊，標明來源同核實程度，唔留空白。詳見 prize_verification_2027_01_01。",
    "scoring_changed": false,
    "cumulative_changed": false
   }
  },
  {
   "issue": "26150",
   "issue_full": "2026150",
   "draw_date": "2026-12-29",
   "reviewed_at": "2026-12-29T21:52:00+08:00",
   "framework_version": "ssq-v2",
   "winning_reds": [
    5,
    7,
    15,
    18,
    27,
    32
   ],
   "winning_blue": 3,
   "sources": [
    {
     "name": "500.com datachart",
     "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
     "reds": [
      5,
      7,
      15,
      18,
      27,
      32
     ],
     "blue": 3,
     "date": "2026-12-29",
     "prize_fields": "獎池/一二等獎注數金額/總投注額均為0（21:40 HKT 查核時未更新）"
    },
    {
     "name": "一定牛 ydniu.com",
     "url": "https://www.ydniu.com/open/ssqsjh-500.html",
     "issue": "2026150",
     "reds": [
      5,
      7,
      15,
      18,
      27,
      32
     ],
     "blue": 3,
     "date": "2026-12-29",
     "prize_fields": "只更新開獎號碼，未顯示一二等獎注數/金額、銷量、獎池"
    },
    {
     "name": "中國福利彩票 cwl.gov.cn（官方，優先）",
     "url": "https://www.cwl.gov.cn/",
     "status": "被网宿云安全平台封鎖（首頁同 https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/ 均只顯示「网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...」，等候、重載、更換瀏覽環境後仍同一封鎖頁），未能取得官方公告對照；待封鎖解除後覆核"
    }
   ],
   "sources_agree": true,
   "official_first_second_prize": "已補齊（官方渠道＋多來源一致）（2027-01-01 補核）：一等獎 7 注 × ¥7,791,586；二等獎 242 注 × ¥100,935；二等獎特別獎派送已於 26145 期結束，本期無；銷量 ¥386,158,838；獎池 ¥1,398,837,652。來源：期號/日期/紅藍號碼/銷量/一二三等獎注數經杭州福彩官方開獎列表核實（https://www.hzfucai.net/kjgg/ssq，該列表逐期連結中國福利彩票官方公告）；一二等獎單注金額同獎池確切數字由 500.com datachart 同樂彩網 17500.cn 兩個獨立來源一致提供，屬多來源一致嘅第三方數據，唔冒充官方直讀。中國福利彩票官網 cwl.gov.cn 官方公告（https://www.cwl.gov.cn/c/2026/12/29/678057.shtml）2027-01-01 再試仍被网宿云安全平台封鎖（HTTP 403），未能直讀；號碼、計分同累計不變。之後每期覆盤先試官網，封鎖就用杭州福彩官方列表＋多來源一致第三方數據補齊並標明來源，唔再留空白。",
   "results": {
    "A": {
     "reds": [
      7,
      8,
      14,
      17,
      27,
      30
     ],
     "blue": 11,
     "matched_reds": [
      7,
      27
     ],
     "red_hits": 2,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "B": {
     "reds": [
      8,
      12,
      16,
      18,
      20,
      26
     ],
     "blue": 7,
     "matched_reds": [
      18
     ],
     "red_hits": 1,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "C": {
     "reds": [
      2,
      4,
      10,
      13,
      22,
      30
     ],
     "blue": 12,
     "matched_reds": [],
     "red_hits": 0,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "D": {
     "reds": [
      1,
      22,
      27,
      29,
      31,
      33
     ],
     "blue": 1,
     "matched_reds": [
      27
     ],
     "red_hits": 1,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    }
   },
   "cumulative": {
    "issues_reviewed": 8,
    "tickets": 32,
    "total_red_hits": 36,
    "blue_hits": 2,
    "any_prize_tickets": 2
   },
   "theory_expectation": {
    "total_red_hits_32_tickets": 34.9088,
    "blue_hits_32_tickets": 2.0,
    "any_prize_32_tickets": 2.1472,
    "total_red_hits_4_tickets": 4.3636,
    "blue_hits_4_tickets": 0.25,
    "any_prize_4_tickets": 0.2684
   },
   "reproducibility": {
    "method": "deterministic-rerun (v2, no seed)",
    "identical": true,
    "matches_issued_26150": true,
    "gen_seconds": [
     2.7,
     0.4
    ],
    "optimality": {
     "total_scaled_exact": 147795702,
     "optimal_red_total_scaled": 116849760,
     "blue_total_scaled": 30945942,
     "match": true,
     "candidate_counts": {
      "A": 148748,
      "B": 40076,
      "C": 14015,
      "D": 282673
     },
     "cross_set_cost_scaled": 480,
     "search_nodes": 9,
     "detail": "總分等於分支定界證明嘅全球最高（total_scaled_exact = optimal_red_total_scaled + blue_total_scaled），同分字典序由phase2保證，每組strategy_pass通過"
    }
   },
   "definition_checks": {
    "A": {
     "pass": true,
     "metrics": {
      "sum": 103,
      "odd": 3,
      "zones": [
       2,
       2,
       2
      ],
      "span": 23,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 4.167,
      "overall_avg_red_omission": 4.152,
      "red_omission_top8_count": 1,
      "avg_red_last50": 9.167,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 3,
      "blue_omission": 17,
      "blue_last50": 5,
      "popularity_score": 4,
      "reds_ge_27": 2,
      "reds_gt_31": 0
     }
    },
    "B": {
     "pass": true,
     "metrics": {
      "sum": 100,
      "odd": 0,
      "zones": [
       1,
       4,
       1
      ],
      "span": 18,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 10,
      "overall_avg_red_omission": 4.152,
      "red_omission_top8_count": 6,
      "avg_red_last50": 6.667,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 0,
      "blue_omission": 51,
      "blue_last50": 0,
      "popularity_score": 3,
      "reds_ge_27": 0,
      "reds_gt_31": 0
     }
    },
    "C": {
     "pass": true,
     "metrics": {
      "sum": 81,
      "odd": 1,
      "zones": [
       3,
       2,
       1
      ],
      "span": 28,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 1.667,
      "overall_avg_red_omission": 4.152,
      "red_omission_top8_count": 0,
      "avg_red_last50": 13.667,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 6,
      "blue_omission": 0,
      "blue_last50": 8,
      "popularity_score": 1,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     }
    },
    "D": {
     "pass": true,
     "metrics": {
      "sum": 143,
      "odd": 5,
      "zones": [
       1,
       1,
       4
      ],
      "span": 32,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 2.333,
      "overall_avg_red_omission": 4.152,
      "red_omission_top8_count": 1,
      "avg_red_last50": 9.5,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 2,
      "blue_omission": 8,
      "blue_last50": 1,
      "popularity_score": 0,
      "reds_ge_27": 4,
      "reds_gt_31": 1
     }
    }
   },
   "sets_detail": {
    "A": {
     "score": 0.3753,
     "red_rank": 1,
     "candidate_count": 148748,
     "strategy_alone_top": {
      "reds": [
       7,
       8,
       14,
       17,
       27,
       30
      ],
      "blue": 11,
      "score": 0.3753
     },
     "cross_set_cost": 0.0,
     "metrics": {
      "sum": 103,
      "odd": 3,
      "zones": [
       2,
       2,
       2
      ],
      "span": 23,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 4.167,
      "overall_avg_red_omission": 4.152,
      "red_omission_top8_count": 1,
      "avg_red_last50": 9.167,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 3,
      "blue_omission": 17,
      "blue_last50": 5,
      "popularity_score": 4,
      "reds_ge_27": 2,
      "reds_gt_31": 0
     },
     "blue_avg_omission": 17.188,
     "blue_omission_p75": 25
    },
    "B": {
     "score": 32.6397,
     "red_rank": 1,
     "candidate_count": 40076,
     "strategy_alone_top": {
      "reds": [
       8,
       12,
       16,
       18,
       20,
       26
      ],
      "blue": 7,
      "score": 32.6397
     },
     "cross_set_cost": 0.0,
     "metrics": {
      "sum": 100,
      "odd": 0,
      "zones": [
       1,
       4,
       1
      ],
      "span": 18,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 10,
      "overall_avg_red_omission": 4.152,
      "red_omission_top8_count": 6,
      "avg_red_last50": 6.667,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 0,
      "blue_omission": 51,
      "blue_last50": 0,
      "popularity_score": 3,
      "reds_ge_27": 0,
      "reds_gt_31": 0
     },
     "blue_avg_omission": 17.188,
     "blue_omission_p75": 25
    },
    "C": {
     "score": 47.795,
     "red_rank": 1,
     "candidate_count": 14015,
     "strategy_alone_top": {
      "reds": [
       2,
       4,
       10,
       13,
       22,
       30
      ],
      "blue": 12,
      "score": 47.795
     },
     "cross_set_cost": 0.0,
     "metrics": {
      "sum": 81,
      "odd": 1,
      "zones": [
       3,
       2,
       1
      ],
      "span": 28,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 1.667,
      "overall_avg_red_omission": 4.152,
      "red_omission_top8_count": 0,
      "avg_red_last50": 13.667,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 6,
      "blue_omission": 0,
      "blue_last50": 8,
      "popularity_score": 1,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     },
     "blue_avg_omission": 17.188,
     "blue_omission_p75": 25
    },
    "D": {
     "score": 6.0224,
     "red_rank": 2,
     "candidate_count": 282673,
     "strategy_alone_top": {
      "reds": [
       1,
       14,
       27,
       29,
       31,
       33
      ],
      "blue": 1,
      "score": 6.0227
     },
     "cross_set_cost": 0.0003,
     "metrics": {
      "sum": 143,
      "odd": 5,
      "zones": [
       1,
       1,
       4
      ],
      "span": 32,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 2.333,
      "overall_avg_red_omission": 4.152,
      "red_omission_top8_count": 1,
      "avg_red_last50": 9.5,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 2,
      "blue_omission": 8,
      "blue_last50": 1,
      "popularity_score": 0,
      "reds_ge_27": 4,
      "reds_gt_31": 1
     },
     "blue_avg_omission": 17.188,
     "blue_omission_p75": 25
    }
   },
   "structural_inspection": {
    "definition_compliance": {
     "A": "通過：奇數3（=3）、和值103（85–120，距最近邊界17）、三區2/2/2、跨度23（≥18，+5）、連號對1（≤1）、藍球11遺漏17（≤21.188，餘量4.188）",
     "B": "通過：平均遺漏10（門檻6.642，精確邊際+3.358）、遺漏Top8有6個（≥2）、三區1/4/1、無三連、藍球07遺漏51（≥第75百分位25）",
     "C": "通過：平均近50 13.667（門檻11.364，精確邊際+2.303）、近50 Top10有6個（≥2）、三區3/2/1、無三連、藍球12近50有8次（≥4）",
     "D": "通過：熱門度0（≤2，餘量2）、連號對0（≤1）、≥27紅球4個、>31紅球1個、藍球01非熱門且非上期藍球12",
     "cross_set": "通過：distinct紅球20（下限20）、distinct藍球4、最大兩兩重疊1（≤1）",
     "optimality": "通過：重跑 make_sets_scored 兩次逐字相同並同已發出號碼一致；總分86.8324等於分支定界證明嘅全球最高（total_scaled_exact 147,795,702 = 紅球最優116,849,760 + 藍球最優30,945,942），同分字典序正確，每組 strategy_pass 通過，唔屬實現錯誤",
     "exact_margins": {
      "B_sum_omission": 60,
      "total_omission": 137,
      "B_margin_exact": 3.3575757575757574,
      "B_margin_3dp": 3.358,
      "C_sum_last50": 82,
      "total_last50": 300,
      "C_margin_exact": 2.303030303030303,
      "C_margin_3dp": 2.303,
      "blue_avg_omission": 17.188,
      "blue_omission_p75": 25
     }
    },
    "cumulative_vs_theory": {
     "by_version": {
      "ssq-v1": {
       "per_strategy": {
        "A": {
         "tickets": 3,
         "red_hits": 1,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": -1.512,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        },
        "B": {
         "tickets": 3,
         "red_hits": 4,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": 0.484,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        },
        "C": {
         "tickets": 3,
         "red_hits": 4,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": 0.484,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        },
        "D": {
         "tickets": 3,
         "red_hits": 4,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": 0.484,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        }
       },
       "total": {
        "tickets": 12,
        "red_hits": 13,
        "theory_red_hits": 13.0908,
        "se_red_total": 3.0061,
        "z_red": -0.03,
        "blue_hits": 0,
        "theory_blue": 0.75,
        "se_blue": 0.8385,
        "z_blue": -0.894,
        "any_prize": 0,
        "theory_any_prize": 0.8052,
        "se_any_prize": 0.8667,
        "z_any_prize": -0.929
       }
      },
      "ssq-v2": {
       "per_strategy": {
        "A": {
         "tickets": 5,
         "red_hits": 3,
         "theory_red_hits": 5.4545,
         "se_total_red": 1.9405,
         "z_red": -1.265,
         "blue_hits": 0,
         "theory_blue": 0.3125,
         "se_blue": 0.5413,
         "z_blue": -0.577,
         "any_prize": 0,
         "theory_any_prize": 0.3355,
         "se_any_prize": 0.5595,
         "z_any_prize": -0.6
        },
        "B": {
         "tickets": 5,
         "red_hits": 9,
         "theory_red_hits": 5.4545,
         "se_total_red": 1.9405,
         "z_red": 1.827,
         "blue_hits": 0,
         "theory_blue": 0.3125,
         "se_blue": 0.5413,
         "z_blue": -0.577,
         "any_prize": 0,
         "theory_any_prize": 0.3355,
         "se_any_prize": 0.5595,
         "z_any_prize": -0.6
        },
        "C": {
         "tickets": 5,
         "red_hits": 5,
         "theory_red_hits": 5.4545,
         "se_total_red": 1.9405,
         "z_red": -0.234,
         "blue_hits": 2,
         "theory_blue": 0.3125,
         "se_blue": 0.5413,
         "z_blue": 3.118,
         "any_prize": 2,
         "theory_any_prize": 0.3355,
         "se_any_prize": 0.5595,
         "z_any_prize": 2.975
        },
        "D": {
         "tickets": 5,
         "red_hits": 6,
         "theory_red_hits": 5.4545,
         "se_total_red": 1.9405,
         "z_red": 0.281,
         "blue_hits": 0,
         "theory_blue": 0.3125,
         "se_blue": 0.5413,
         "z_blue": -0.577,
         "any_prize": 0,
         "theory_any_prize": 0.3355,
         "se_any_prize": 0.5595,
         "z_any_prize": -0.6
        }
       },
       "total": {
        "tickets": 20,
        "red_hits": 23,
        "theory_red_hits": 21.818,
        "se_red_total": 3.8809,
        "z_red": 0.305,
        "blue_hits": 2,
        "theory_blue": 1.25,
        "se_blue": 1.0825,
        "z_blue": 0.693,
        "any_prize": 2,
        "theory_any_prize": 1.342,
        "se_any_prize": 1.1189,
        "z_any_prize": 0.588
       }
      },
      "total": {
       "per_strategy": {
        "A": {
         "tickets": 8,
         "red_hits": 4,
         "theory_red_hits": 8.7272,
         "se_total_red": 2.4545,
         "z_red": -1.926,
         "blue_hits": 0,
         "theory_blue": 0.5,
         "se_blue": 0.6847,
         "z_blue": -0.73,
         "any_prize": 0,
         "theory_any_prize": 0.5368,
         "se_any_prize": 0.7077,
         "z_any_prize": -0.759
        },
        "B": {
         "tickets": 8,
         "red_hits": 13,
         "theory_red_hits": 8.7272,
         "se_total_red": 2.4545,
         "z_red": 1.741,
         "blue_hits": 0,
         "theory_blue": 0.5,
         "se_blue": 0.6847,
         "z_blue": -0.73,
         "any_prize": 0,
         "theory_any_prize": 0.5368,
         "se_any_prize": 0.7077,
         "z_any_prize": -0.759
        },
        "C": {
         "tickets": 8,
         "red_hits": 9,
         "theory_red_hits": 8.7272,
         "se_total_red": 2.4545,
         "z_red": 0.111,
         "blue_hits": 2,
         "theory_blue": 0.5,
         "se_blue": 0.6847,
         "z_blue": 2.191,
         "any_prize": 2,
         "theory_any_prize": 0.5368,
         "se_any_prize": 0.7077,
         "z_any_prize": 2.068
        },
        "D": {
         "tickets": 8,
         "red_hits": 10,
         "theory_red_hits": 8.7272,
         "se_total_red": 2.4545,
         "z_red": 0.519,
         "blue_hits": 0,
         "theory_blue": 0.5,
         "se_blue": 0.6847,
         "z_blue": -0.73,
         "any_prize": 0,
         "theory_any_prize": 0.5368,
         "se_any_prize": 0.7077,
         "z_any_prize": -0.759
        }
       },
       "total": {
        "tickets": 32,
        "red_hits": 36,
        "theory_red_hits": 34.9088,
        "se_red_total": 4.909,
        "z_red": 0.222,
        "blue_hits": 2,
        "theory_blue": 2.0,
        "se_blue": 1.3693,
        "z_blue": 0.0,
        "any_prize": 2,
        "theory_any_prize": 2.1472,
        "se_any_prize": 1.4153,
        "z_any_prize": -0.104
       }
      }
     },
     "method_note": "紅球標準誤以單注超幾何標準差0.8678按獨立近似合成；四組同場開獎且兩兩重疊≤1，注間相關性令實際標準誤略有偏差。v2 只有5期（20注），逐組 z 只作噪音範圍參考，單期唔觸發改方向",
     "interpretation": "本期四注紅球4對理論4.3636、藍球0對0.25、任意獎級0對0.2684。v1 累計（3期12注）：紅球13對13.0908、藍球0對0.75、任意獎級0對0.8052。v2 累計（5期20注）：紅球23對21.818（z +0.305）、藍球2對1.25（z +0.693）、任意獎級2對1.342（z +0.588）。總累計（v1+v2，8期32注）：紅球36對34.9088（z +0.222）、藍球2對2.0（z +0.0）、任意獎級2對2.1472（z -0.104），全部喺噪音範圍，無持續偏離證據。逐組小樣本 z（例如 C 藍球）只作噪音參考，唔觸發改方向。"
    },
    "variant_backtests": {
     "window_200_v2": {
      "from_issue": "2025102",
      "to_issue": "2026150",
      "draws": 200,
      "method": "expanding window; ssq-v2 scored generation (phase-1 proven optimum example; lex phase skipped for backtest speed); variants share one prepare per target",
      "results": {
       "v2": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.12,
           0.0654
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.075,
           0.0591
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.195,
           0.0599
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.08,
           0.063
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.47,
         0.1086
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.32,
        "share_distinct_eq_20": 0.735
       },
       "V22": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.025,
           0.0622
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.05,
           0.0154
          ]
         },
         "B": {
          "avg_red_hits": [
           1.07,
           0.0594
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.195,
           0.0595
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.065,
           0.06
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.355,
         0.0869
        ],
        "blue_hits_total": 48,
        "any_prize_total": 52,
        "avg_distinct_reds": 22,
        "share_distinct_eq_20": 0.0,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            -0.095,
            0.074
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0087
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.01
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            -0.015,
            0.0278
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          -0.115,
          0.0782
         ],
         "total_red_hits_diff_z": -1.471
        }
       },
       "VC30": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.12,
           0.0654
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.075,
           0.0591
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.195,
           0.0599
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.08,
           0.063
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.47,
         0.1086
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.32,
        "share_distinct_eq_20": 0.735,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VB18": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.12,
           0.0654
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.075,
           0.0591
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.195,
           0.0599
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.08,
           0.063
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.47,
         0.1086
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.32,
        "share_distinct_eq_20": 0.735,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VD1": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.12,
           0.0654
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.075,
           0.0591
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.195,
           0.0599
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.08,
           0.063
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.47,
         0.1086
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.32,
        "share_distinct_eq_20": 0.735,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VBLUE": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.12,
           0.0654
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.075,
           0.0591
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.195,
           0.0599
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.08,
           0.063
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.47,
         0.1086
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.32,
        "share_distinct_eq_20": 0.735,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VDISP": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.1,
           0.0604
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.07,
           0.0581
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.19,
           0.0589
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.085,
           0.0624
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.445,
         0.1048
        ],
        "blue_hits_total": 48,
        "any_prize_total": 53,
        "avg_distinct_reds": 20.35,
        "share_distinct_eq_20": 0.71,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            -0.02,
            0.0458
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0194
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0229
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0.005,
            0.0278
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          -0.025,
          0.0602
         ],
         "total_red_hits_diff_z": -0.415
        }
       }
      },
      "v2_repetition": {
       "pairs": 199,
       "same_set_as_prev": {
        "A": 0.407,
        "B": 0.2462,
        "C": 0.4171,
        "D": 0.5779
       }
      },
      "multiple_testing": {
       "n_variants": 7,
       "required_z": 2.690109527158866,
       "best_variant_z": 0,
       "best_verdict": {
        "z": 0.0,
        "n_variants": 7,
        "required_z": 2.69,
        "p_value": 1.0,
        "adjusted_p": 1.0,
        "passes_corrected_bar": false,
        "passes_naive_bar": false
       },
       "per_variant_verdicts": {
        "V22": {
         "z": -1.471,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 0.14129111687235718,
         "adjusted_p": 0.6557121559415879,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VC30": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VB18": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VD1": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VBLUE": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VDISP": {
         "z": -0.415,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 0.6781419031236624,
         "adjusted_p": 0.9996421911542247,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        }
       },
       "note": "N=7（現行 v2 + 6 個變體 V22/VC30/VB18/VD1/VBLUE/VDISP）；改善要算超出噪音，配對 z 必須 ≥ max(2, Bonferroni(7))=2.690109527158866。配對紅球總差：V22 -0.115±0.078（z -1.471）；VC30 +0.000±0.000（z +0.000）；VB18 +0.000±0.000（z +0.000）；VD1 +0.000±0.000（z +0.000）；VBLUE +0.000±0.000（z +0.000）；VDISP -0.025±0.060（z -0.415）。最佳變體原始 z +0.000，未超出噪音（已計多重測試修正）。"
      },
      "interpretation": "v2 現行200期：每期四注紅球4.47（SE 0.1086，理論4.3636）、藍球合計48（理論50.0）、任意獎級合計54（理論53.7）、distinct平均20.32（=20佔74%）。六個變體均無超出噪音嘅改善（已計多重測試修正），唔包裝成優化。v2 相鄰期重複率屬已知性格，distinct 貼近下限20 屬預期，記錄供深檢視。"
     }
    },
    "data_integrity": {
     "draws": 3547,
     "latest_issue": "2026150",
     "red_chi_square_df32": 46.82,
     "blue_chi_square_df15": 8.2,
     "sources_agree": true,
     "note": "兩個第三方來源對期號/日期/號碼完全一致；官方 cwl.gov.cn 仍被网宿云封鎖，2026143/2026145/2026146/2026147/2026148/2026149/2026150 一二等獎注數/金額、銷量、獎池官方數字未核實（2026144 已官方核實，唔再試；本期無獎級，計分唔受影響）；第三方數字已記錄於各自覆盤，唔冒充官方。玩法/獎級規則未見變化；派獎只適用單票≥¥20，紙上每注¥2唔合資格，計分按基本獎級。"
    },
    "alternative_directions": "檢視過 distinct≥22、C 門檻1.30、B 遺漏門檻1.8、D 熱門度≤1、C 藍球近50≥5、跨期分散六個方向：回測均未顯示超出噪音改善（已計多重測試修正）。任何替代方向只影響結構紀律/分獎風險/覆蓋分散，唔提高中獎概率；證據未達門檻，唔提出換方向。"
   },
   "structural_conclusion": "四組全部通過 ssq-v2 定義並證明為全球最高分（distinct 20（貼下限，v2 已知性格）；B 精確邊際+3.358、C +2.303）；v2 累計紅球23對理論21.818（z +0.305），總累計36對34.9088（z +0.222），喺噪音範圍；200期六變體配對回測（N=7，修正門檻 z≥2.690109527158866，最佳原始 z +0.000）無超出噪音改善。無需改方向。",
   "direction_change": "none",
   "official_recheck_2026_12_31": {
    "checked_at": "2026-12-31T21:43:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/"
    ],
    "note": "等候、重載、更換瀏覽環境後仍同一封鎖頁；官方一二等獎注數/金額、銷量、獎池維持未核實，第三方數字唔作官方數字，計分同累計不變。待辦條款保留，27001 覆盤再試。",
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "prize_verification_2027_01_01": {
    "verified_at": "2027-01-01T10:25:00+08:00",
    "level": "已補齊（官方渠道＋多來源一致）",
    "draw_date": "2026-12-29",
    "reds": [
     5,
     7,
     15,
     18,
     27,
     32
    ],
    "blue": 3,
    "sales_cny": 386158838,
    "pool_cny": 1398837652,
    "first_prize": {
     "count": 7,
     "amount_cny": 7791586
    },
    "second_prize": {
     "count": 242,
     "amount_cny": 100935
    },
    "second_prize_special": null,
    "official_announcement_url": "https://www.cwl.gov.cn/c/2026/12/29/678057.shtml",
    "official_announcement_direct_read": false,
    "official_announcement_block": "cwl.gov.cn 2027-01-01 再試仍 HTTP 403（网宿云安全平台封鎖）",
    "sources": [
     {
      "name": "杭州福彩官方開獎列表",
      "url": "https://www.hzfucai.net/kjgg/ssq",
      "covers": "期號/日期/紅藍號碼/銷量/一二三等獎注數，逐期連結 cwl.gov.cn 官方公告"
     },
     {
      "name": "500.com datachart",
      "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
      "covers": "獎池/一二等獎注數金額/銷量（第三方）"
     },
     {
      "name": "樂彩網 17500.cn",
      "url": "https://www.17500.cn/kj/detail-ssq-202626150.html",
      "covers": "投注總額/獎池/各獎級注數金額（第三方）"
     }
    ],
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2027_01_01": {
    "checked_at": "2027-01-01T10:25:00+08:00",
    "official_status": "cwl_blocked_403_filled_via_official_channels_and_multi_source",
    "note": "按用戶 2027-01-01 要求：官方封鎖就聯網搜尋其他可靠來源補齊，標明來源同核實程度，唔留空白。詳見 prize_verification_2027_01_01。",
    "scoring_changed": false,
    "cumulative_changed": false
   }
  },
  {
   "issue": "26151",
   "issue_full": "2026151",
   "draw_date": "2026-12-31",
   "reviewed_at": "2026-12-31T21:52:00+08:00",
   "framework_version": "ssq-v2",
   "winning_reds": [
    5,
    15,
    16,
    17,
    22,
    31
   ],
   "winning_blue": 8,
   "sources": [
    {
     "name": "500.com datachart",
     "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
     "reds": [
      5,
      15,
      16,
      17,
      22,
      31
     ],
     "blue": 8,
     "date": "2026-12-31",
     "prize_fields": "獎池/一二等獎注數金額/總投注額均為0（21:40 HKT 查核時未更新）"
    },
    {
     "name": "一定牛 ydniu.com",
     "url": "https://www.ydniu.com/open/ssq/",
     "issue": "2026151",
     "reds": [
      5,
      15,
      16,
      17,
      22,
      31
     ],
     "blue": 8,
     "date": "2026-12-31",
     "prize_fields": "只更新開獎號碼，未顯示一二等獎注數/金額、銷量、獎池"
    },
    {
     "name": "中國福利彩票 cwl.gov.cn（官方，優先）",
     "url": "https://www.cwl.gov.cn/",
     "status": "被网宿云安全平台封鎖（首頁同 https://www.cwl.gov.cn/ygkj/wqkjgg/ssq/ 均只顯示「网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...」，等候、重載、更換瀏覽環境後仍同一封鎖頁），未能取得官方公告對照；待封鎖解除後覆核"
    }
   ],
   "sources_agree": true,
   "official_first_second_prize": "已補齊（官方渠道＋多來源一致）（2027-01-01 補核）：一等獎 11 注 × ¥6,372,475；二等獎 102 注 × ¥185,015；二等獎特別獎派送已於 26145 期結束，本期無；銷量 ¥394,209,668；獎池 ¥1,385,355,022。來源：期號/日期/紅藍號碼/銷量/一二三等獎注數經杭州福彩官方開獎列表核實（https://www.hzfucai.net/kjgg/ssq，該列表逐期連結中國福利彩票官方公告）；一二等獎單注金額同獎池確切數字由 500.com datachart 同樂彩網 17500.cn 兩個獨立來源一致提供，屬多來源一致嘅第三方數據，唔冒充官方直讀。中國福利彩票官網 cwl.gov.cn 官方公告（https://www.cwl.gov.cn/c/2026/12/31/678371.shtml）2027-01-01 再試仍被网宿云安全平台封鎖（HTTP 403），未能直讀；號碼、計分同累計不變。之後每期覆盤先試官網，封鎖就用杭州福彩官方列表＋多來源一致第三方數據補齊並標明來源，唔再留空白。",
   "results": {
    "A": {
     "reds": [
      1,
      7,
      17,
      18,
      26,
      32
     ],
     "blue": 11,
     "matched_reds": [
      17
     ],
     "red_hits": 1,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "B": {
     "reds": [
      8,
      12,
      16,
      20,
      26,
      28
     ],
     "blue": 7,
     "matched_reds": [
      16
     ],
     "red_hits": 1,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "C": {
     "reds": [
      4,
      10,
      13,
      22,
      27,
      30
     ],
     "blue": 12,
     "matched_reds": [
      22
     ],
     "red_hits": 1,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "D": {
     "reds": [
      1,
      14,
      27,
      29,
      31,
      33
     ],
     "blue": 1,
     "matched_reds": [
      31
     ],
     "red_hits": 1,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    }
   },
   "cumulative": {
    "issues_reviewed": 9,
    "tickets": 36,
    "total_red_hits": 40,
    "blue_hits": 2,
    "any_prize_tickets": 2
   },
   "theory_expectation": {
    "total_red_hits_36_tickets": 39.2724,
    "blue_hits_36_tickets": 2.25,
    "any_prize_36_tickets": 2.4156,
    "total_red_hits_4_tickets": 4.3636,
    "blue_hits_4_tickets": 0.25,
    "any_prize_4_tickets": 0.2684
   },
   "reproducibility": {
    "method": "deterministic-rerun (v2, no seed)",
    "identical": true,
    "matches_issued_26151": true,
    "gen_seconds": [
     2.7,
     0.4
    ],
    "optimality": {
     "total_scaled_exact": 148318296,
     "optimal_red_total_scaled": 117076320,
     "blue_total_scaled": 31241976,
     "match": true,
     "candidate_counts": {
      "A": 148748,
      "B": 47761,
      "C": 9594,
      "D": 282673
     },
     "cross_set_cost_scaled": 25920,
     "search_nodes": 8,
     "detail": "總分等於分支定界證明嘅全球最高（total_scaled_exact = optimal_red_total_scaled + blue_total_scaled），同分字典序由phase2保證，每組strategy_pass通過"
    }
   },
   "definition_checks": {
    "A": {
     "pass": true,
     "metrics": {
      "sum": 101,
      "odd": 3,
      "zones": [
       2,
       2,
       2
      ],
      "span": 31,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 4,
      "overall_avg_red_omission": 4.091,
      "red_omission_top8_count": 2,
      "avg_red_last50": 8.333,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 0,
      "blue_omission": 18,
      "blue_last50": 5,
      "popularity_score": 2,
      "reds_ge_27": 1,
      "reds_gt_31": 1
     }
    },
    "B": {
     "pass": true,
     "metrics": {
      "sum": 110,
      "odd": 0,
      "zones": [
       1,
       3,
       2
      ],
      "span": 20,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 10.833,
      "overall_avg_red_omission": 4.091,
      "red_omission_top8_count": 6,
      "avg_red_last50": 6.667,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 0,
      "blue_omission": 52,
      "blue_last50": 0,
      "popularity_score": 3,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     }
    },
    "C": {
     "pass": true,
     "metrics": {
      "sum": 106,
      "odd": 2,
      "zones": [
       2,
       2,
       2
      ],
      "span": 26,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 2.5,
      "overall_avg_red_omission": 4.091,
      "red_omission_top8_count": 0,
      "avg_red_last50": 13.333,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 6,
      "blue_omission": 1,
      "blue_last50": 8,
      "popularity_score": 1,
      "reds_ge_27": 2,
      "reds_gt_31": 0
     }
    },
    "D": {
     "pass": true,
     "metrics": {
      "sum": 135,
      "odd": 5,
      "zones": [
       1,
       1,
       4
      ],
      "span": 32,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 3.667,
      "overall_avg_red_omission": 4.091,
      "red_omission_top8_count": 1,
      "avg_red_last50": 9,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 2,
      "blue_omission": 9,
      "blue_last50": 1,
      "popularity_score": 0,
      "reds_ge_27": 4,
      "reds_gt_31": 1
     }
    }
   },
   "sets_detail": {
    "A": {
     "score": 0.329,
     "red_rank": 8,
     "candidate_count": 148748,
     "strategy_alone_top": {
      "reds": [
       7,
       8,
       14,
       17,
       27,
       30
      ],
      "blue": 11,
      "score": 0.3442
     },
     "cross_set_cost": 0.0152,
     "metrics": {
      "sum": 101,
      "odd": 3,
      "zones": [
       2,
       2,
       2
      ],
      "span": 31,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 4,
      "overall_avg_red_omission": 4.091,
      "red_omission_top8_count": 2,
      "avg_red_last50": 8.333,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 0,
      "blue_omission": 18,
      "blue_last50": 5,
      "popularity_score": 2,
      "reds_ge_27": 1,
      "reds_gt_31": 1
     },
     "blue_avg_omission": 17.5,
     "blue_omission_p75": 26
    },
    "B": {
     "score": 33.6351,
     "red_rank": 1,
     "candidate_count": 47761,
     "strategy_alone_top": {
      "reds": [
       8,
       12,
       16,
       20,
       26,
       28
      ],
      "blue": 7,
      "score": 33.6351
     },
     "cross_set_cost": 0.0,
     "metrics": {
      "sum": 110,
      "odd": 0,
      "zones": [
       1,
       3,
       2
      ],
      "span": 20,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 10.833,
      "overall_avg_red_omission": 4.091,
      "red_omission_top8_count": 6,
      "avg_red_last50": 6.667,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 0,
      "blue_omission": 52,
      "blue_last50": 0,
      "popularity_score": 3,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     },
     "blue_avg_omission": 17.5,
     "blue_omission_p75": 26
    },
    "C": {
     "score": 47.1282,
     "red_rank": 1,
     "candidate_count": 9594,
     "strategy_alone_top": {
      "reds": [
       4,
       10,
       13,
       22,
       27,
       30
      ],
      "blue": 12,
      "score": 47.1282
     },
     "cross_set_cost": 0.0,
     "metrics": {
      "sum": 106,
      "odd": 2,
      "zones": [
       2,
       2,
       2
      ],
      "span": 26,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 2.5,
      "overall_avg_red_omission": 4.091,
      "red_omission_top8_count": 0,
      "avg_red_last50": 13.333,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 6,
      "blue_omission": 1,
      "blue_last50": 8,
      "popularity_score": 1,
      "reds_ge_27": 2,
      "reds_gt_31": 0
     },
     "blue_avg_omission": 17.5,
     "blue_omission_p75": 26
    },
    "D": {
     "score": 6.0226,
     "red_rank": 1,
     "candidate_count": 282673,
     "strategy_alone_top": {
      "reds": [
       1,
       14,
       27,
       29,
       31,
       33
      ],
      "blue": 1,
      "score": 6.0226
     },
     "cross_set_cost": 0.0,
     "metrics": {
      "sum": 135,
      "odd": 5,
      "zones": [
       1,
       1,
       4
      ],
      "span": 32,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 3.667,
      "overall_avg_red_omission": 4.091,
      "red_omission_top8_count": 1,
      "avg_red_last50": 9,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 2,
      "blue_omission": 9,
      "blue_last50": 1,
      "popularity_score": 0,
      "reds_ge_27": 4,
      "reds_gt_31": 1
     },
     "blue_avg_omission": 17.5,
     "blue_omission_p75": 26
    }
   },
   "structural_inspection": {
    "definition_compliance": {
     "A": "通過：奇數3（=3）、和值101（85–120，距最近邊界16）、三區2/2/2、跨度31（≥18，+13）、連號對1（≤1）、藍球11遺漏18（≤21.5，餘量3.5）",
     "B": "通過：平均遺漏10.833（門檻6.545，精確邊際+4.288）、遺漏Top8有6個（≥2）、三區1/3/2、無三連、藍球07遺漏52（≥第75百分位26）",
     "C": "通過：平均近50 13.333（門檻11.364，精確邊際+1.970）、近50 Top10有6個（≥2）、三區2/2/2、無三連、藍球12近50有8次（≥4）",
     "D": "通過：熱門度0（≤2，餘量2）、連號對0（≤1）、≥27紅球4個、>31紅球1個、藍球01非熱門且非上期藍球03",
     "cross_set": "通過：distinct紅球21（下限20）、distinct藍球4、最大兩兩重疊1（≤1）",
     "optimality": "通過：重跑 make_sets_scored 兩次逐字相同並同已發出號碼一致；總分87.1149等於分支定界證明嘅全球最高（total_scaled_exact 148,318,296 = 紅球最優117,076,320 + 藍球最優31,241,976），同分字典序正確，每組 strategy_pass 通過，唔屬實現錯誤",
     "exact_margins": {
      "B_sum_omission": 65,
      "total_omission": 135,
      "B_margin_exact": 4.287878787878788,
      "B_margin_3dp": 4.288,
      "C_sum_last50": 80,
      "total_last50": 300,
      "C_margin_exact": 1.9696969696969697,
      "C_margin_3dp": 1.97,
      "blue_avg_omission": 17.5,
      "blue_omission_p75": 26
     }
    },
    "cumulative_vs_theory": {
     "by_version": {
      "ssq-v1": {
       "per_strategy": {
        "A": {
         "tickets": 3,
         "red_hits": 1,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": -1.512,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        },
        "B": {
         "tickets": 3,
         "red_hits": 4,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": 0.484,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        },
        "C": {
         "tickets": 3,
         "red_hits": 4,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": 0.484,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        },
        "D": {
         "tickets": 3,
         "red_hits": 4,
         "theory_red_hits": 3.2727,
         "se_total_red": 1.5031,
         "z_red": 0.484,
         "blue_hits": 0,
         "theory_blue": 0.1875,
         "se_blue": 0.4193,
         "z_blue": -0.447,
         "any_prize": 0,
         "theory_any_prize": 0.2013,
         "se_any_prize": 0.4334,
         "z_any_prize": -0.465
        }
       },
       "total": {
        "tickets": 12,
        "red_hits": 13,
        "theory_red_hits": 13.0908,
        "se_red_total": 3.0061,
        "z_red": -0.03,
        "blue_hits": 0,
        "theory_blue": 0.75,
        "se_blue": 0.8385,
        "z_blue": -0.894,
        "any_prize": 0,
        "theory_any_prize": 0.8052,
        "se_any_prize": 0.8667,
        "z_any_prize": -0.929
       }
      },
      "ssq-v2": {
       "per_strategy": {
        "A": {
         "tickets": 6,
         "red_hits": 4,
         "theory_red_hits": 6.5454,
         "se_total_red": 2.1257,
         "z_red": -1.197,
         "blue_hits": 0,
         "theory_blue": 0.375,
         "se_blue": 0.5929,
         "z_blue": -0.632,
         "any_prize": 0,
         "theory_any_prize": 0.4026,
         "se_any_prize": 0.6129,
         "z_any_prize": -0.657
        },
        "B": {
         "tickets": 6,
         "red_hits": 10,
         "theory_red_hits": 6.5454,
         "se_total_red": 2.1257,
         "z_red": 1.625,
         "blue_hits": 0,
         "theory_blue": 0.375,
         "se_blue": 0.5929,
         "z_blue": -0.632,
         "any_prize": 0,
         "theory_any_prize": 0.4026,
         "se_any_prize": 0.6129,
         "z_any_prize": -0.657
        },
        "C": {
         "tickets": 6,
         "red_hits": 6,
         "theory_red_hits": 6.5454,
         "se_total_red": 2.1257,
         "z_red": -0.257,
         "blue_hits": 2,
         "theory_blue": 0.375,
         "se_blue": 0.5929,
         "z_blue": 2.741,
         "any_prize": 2,
         "theory_any_prize": 0.4026,
         "se_any_prize": 0.6129,
         "z_any_prize": 2.607
        },
        "D": {
         "tickets": 6,
         "red_hits": 7,
         "theory_red_hits": 6.5454,
         "se_total_red": 2.1257,
         "z_red": 0.214,
         "blue_hits": 0,
         "theory_blue": 0.375,
         "se_blue": 0.5929,
         "z_blue": -0.632,
         "any_prize": 0,
         "theory_any_prize": 0.4026,
         "se_any_prize": 0.6129,
         "z_any_prize": -0.657
        }
       },
       "total": {
        "tickets": 24,
        "red_hits": 27,
        "theory_red_hits": 26.1816,
        "se_red_total": 4.2513,
        "z_red": 0.193,
        "blue_hits": 2,
        "theory_blue": 1.5,
        "se_blue": 1.1859,
        "z_blue": 0.422,
        "any_prize": 2,
        "theory_any_prize": 1.6104,
        "se_any_prize": 1.2257,
        "z_any_prize": 0.318
       }
      },
      "total": {
       "per_strategy": {
        "A": {
         "tickets": 9,
         "red_hits": 5,
         "theory_red_hits": 9.8181,
         "se_total_red": 2.6034,
         "z_red": -1.851,
         "blue_hits": 0,
         "theory_blue": 0.5625,
         "se_blue": 0.7262,
         "z_blue": -0.775,
         "any_prize": 0,
         "theory_any_prize": 0.6039,
         "se_any_prize": 0.7506,
         "z_any_prize": -0.805
        },
        "B": {
         "tickets": 9,
         "red_hits": 14,
         "theory_red_hits": 9.8181,
         "se_total_red": 2.6034,
         "z_red": 1.606,
         "blue_hits": 0,
         "theory_blue": 0.5625,
         "se_blue": 0.7262,
         "z_blue": -0.775,
         "any_prize": 0,
         "theory_any_prize": 0.6039,
         "se_any_prize": 0.7506,
         "z_any_prize": -0.805
        },
        "C": {
         "tickets": 9,
         "red_hits": 10,
         "theory_red_hits": 9.8181,
         "se_total_red": 2.6034,
         "z_red": 0.07,
         "blue_hits": 2,
         "theory_blue": 0.5625,
         "se_blue": 0.7262,
         "z_blue": 1.98,
         "any_prize": 2,
         "theory_any_prize": 0.6039,
         "se_any_prize": 0.7506,
         "z_any_prize": 1.86
        },
        "D": {
         "tickets": 9,
         "red_hits": 11,
         "theory_red_hits": 9.8181,
         "se_total_red": 2.6034,
         "z_red": 0.454,
         "blue_hits": 0,
         "theory_blue": 0.5625,
         "se_blue": 0.7262,
         "z_blue": -0.775,
         "any_prize": 0,
         "theory_any_prize": 0.6039,
         "se_any_prize": 0.7506,
         "z_any_prize": -0.805
        }
       },
       "total": {
        "tickets": 36,
        "red_hits": 40,
        "theory_red_hits": 39.2724,
        "se_red_total": 5.2068,
        "z_red": 0.14,
        "blue_hits": 2,
        "theory_blue": 2.25,
        "se_blue": 1.4524,
        "z_blue": -0.172,
        "any_prize": 2,
        "theory_any_prize": 2.4156,
        "se_any_prize": 1.5012,
        "z_any_prize": -0.277
       }
      }
     },
     "method_note": "紅球標準誤以單注超幾何標準差0.8678按獨立近似合成；四組同場開獎且兩兩重疊≤1，注間相關性令實際標準誤略有偏差。v2 只有6期（24注），逐組 z 只作噪音範圍參考，單期唔觸發改方向",
     "interpretation": "本期四注紅球4對理論4.3636、藍球0對0.25、任意獎級0對0.2684。v1 累計（3期12注）：紅球13對13.0908、藍球0對0.75、任意獎級0對0.8052。v2 累計（6期24注）：紅球27對26.1816（z +0.193）、藍球2對1.5（z +0.422）、任意獎級2對1.6104（z +0.318）。總累計（v1+v2，9期36注）：紅球40對39.2724（z +0.14）、藍球2對2.25（z -0.172）、任意獎級2對2.4156（z -0.277），全部喺噪音範圍，無持續偏離證據。逐組小樣本 z（例如 C 藍球）只作噪音參考，唔觸發改方向。"
    },
    "variant_backtests": {
     "window_200_v2": {
      "from_issue": "2025103",
      "to_issue": "2026151",
      "draws": 200,
      "method": "expanding window; ssq-v2 scored generation (phase-1 proven optimum example; lex phase skipped for backtest speed); variants share one prepare per target",
      "results": {
       "v2": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.125,
           0.0652
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.075,
           0.0591
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.195,
           0.0599
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.08,
           0.063
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.475,
         0.1084
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.325,
        "share_distinct_eq_20": 0.73
       },
       "V22": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.025,
           0.0622
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.05,
           0.0154
          ]
         },
         "B": {
          "avg_red_hits": [
           1.07,
           0.0594
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.195,
           0.0595
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.065,
           0.06
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.355,
         0.0869
        ],
        "blue_hits_total": 48,
        "any_prize_total": 52,
        "avg_distinct_reds": 22,
        "share_distinct_eq_20": 0.0,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            -0.1,
            0.0738
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0087
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.01
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            -0.015,
            0.0278
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          -0.12,
          0.078
         ],
         "total_red_hits_diff_z": -1.538
        }
       },
       "VC30": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.125,
           0.0652
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.075,
           0.0591
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.195,
           0.0599
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.08,
           0.063
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.475,
         0.1084
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.325,
        "share_distinct_eq_20": 0.73,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VB18": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.125,
           0.0652
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.075,
           0.0591
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.195,
           0.0599
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.08,
           0.063
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.475,
         0.1084
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.325,
        "share_distinct_eq_20": 0.73,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VD1": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.125,
           0.0652
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.075,
           0.0591
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.195,
           0.0599
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.08,
           0.063
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.475,
         0.1084
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.325,
        "share_distinct_eq_20": 0.73,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VBLUE": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.125,
           0.0652
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.075,
           0.0591
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.195,
           0.0599
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.08,
           0.063
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.475,
         0.1084
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.325,
        "share_distinct_eq_20": 0.73,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VDISP": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.09,
           0.0597
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.07,
           0.0581
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "C": {
          "avg_red_hits": [
           1.19,
           0.0589
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "D": {
          "avg_red_hits": [
           1.095,
           0.0623
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.445,
         0.1043
        ],
        "blue_hits_total": 48,
        "any_prize_total": 53,
        "avg_distinct_reds": 20.355,
        "share_distinct_eq_20": 0.705,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            -0.035,
            0.0449
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0194
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0229
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0.015,
            0.0287
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          -0.03,
          0.06
         ],
         "total_red_hits_diff_z": -0.5
        }
       }
      },
      "v2_repetition": {
       "pairs": 199,
       "same_set_as_prev": {
        "A": 0.407,
        "B": 0.2462,
        "C": 0.4171,
        "D": 0.5729
       }
      },
      "multiple_testing": {
       "n_variants": 7,
       "required_z": 2.690109527158866,
       "best_variant_z": 0,
       "best_verdict": {
        "z": 0.0,
        "n_variants": 7,
        "required_z": 2.69,
        "p_value": 1.0,
        "adjusted_p": 1.0,
        "passes_corrected_bar": false,
        "passes_naive_bar": false
       },
       "per_variant_verdicts": {
        "V22": {
         "z": -1.538,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 0.12404861478300333,
         "adjusted_p": 0.6043054886385677,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VC30": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VB18": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VD1": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VBLUE": {
         "z": 0.0,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 1.0,
         "adjusted_p": 1.0,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        },
        "VDISP": {
         "z": -0.5,
         "n_variants": 7,
         "required_z": 2.69,
         "p_value": 0.6170750774519738,
         "adjusted_p": 0.9987927549529246,
         "passes_corrected_bar": false,
         "passes_naive_bar": false
        }
       },
       "note": "N=7（現行 v2 + 6 個變體 V22/VC30/VB18/VD1/VBLUE/VDISP）；改善要算超出噪音，配對 z 必須 ≥ max(2, Bonferroni(7))=2.690109527158866。配對紅球總差：V22 -0.120±0.078（z -1.538）；VC30 +0.000±0.000（z +0.000）；VB18 +0.000±0.000（z +0.000）；VD1 +0.000±0.000（z +0.000）；VBLUE +0.000±0.000（z +0.000）；VDISP -0.030±0.060（z -0.500）。最佳變體原始 z +0.000，未超出噪音（已計多重測試修正）。"
      },
      "interpretation": "v2 現行200期：每期四注紅球4.475（SE 0.1084，理論4.3636）、藍球合計48（理論50.0）、任意獎級合計54（理論53.7）、distinct平均20.325（=20佔73%）。六個變體均無超出噪音嘅改善（已計多重測試修正），唔包裝成優化。v2 相鄰期重複率屬已知性格，distinct 貼近下限20 屬預期，記錄供深檢視。"
     }
    },
    "data_integrity": {
     "draws": 3548,
     "latest_issue": "2026151",
     "red_chi_square_df32": 46.78,
     "blue_chi_square_df15": 8.08,
     "sources_agree": true,
     "note": "兩個第三方來源對期號/日期/號碼完全一致；官方 cwl.gov.cn 仍被网宿云封鎖，2026143/2026145/2026146/2026147/2026148/2026149/2026150/2026151 一二等獎注數/金額、銷量、獎池官方數字未核實（2026144 已官方核實，唔再試；本期無獎級，計分唔受影響）；第三方數字已記錄於各自覆盤，唔冒充官方。玩法/獎級規則未見變化；派獎只適用單票≥¥20，紙上每注¥2唔合資格，計分按基本獎級。"
    },
    "alternative_directions": "檢視過 distinct≥22、C 門檻1.30、B 遺漏門檻1.8、D 熱門度≤1、C 藍球近50≥5、跨期分散六個方向：回測均未顯示超出噪音改善（已計多重測試修正）。任何替代方向只影響結構紀律/分獎風險/覆蓋分散，唔提高中獎概率；證據未達門檻，唔提出換方向。"
   },
   "structural_conclusion": "四組全部通過 ssq-v2 定義並證明為全球最高分（distinct 21；B 精確邊際+4.288、C +1.970）；v2 累計紅球27對理論26.1816（z +0.193），總累計40對39.2724（z +0.14），喺噪音範圍；200期六變體配對回測（N=7，修正門檻 z≥2.690109527158866，最佳原始 z +0.000）無超出噪音改善。無需改方向。",
   "direction_change": "none",
   "prize_verification_2027_01_01": {
    "verified_at": "2027-01-01T10:25:00+08:00",
    "level": "已補齊（官方渠道＋多來源一致）",
    "draw_date": "2026-12-31",
    "reds": [
     5,
     15,
     16,
     17,
     22,
     31
    ],
    "blue": 8,
    "sales_cny": 394209668,
    "pool_cny": 1385355022,
    "first_prize": {
     "count": 11,
     "amount_cny": 6372475
    },
    "second_prize": {
     "count": 102,
     "amount_cny": 185015
    },
    "second_prize_special": null,
    "official_announcement_url": "https://www.cwl.gov.cn/c/2026/12/31/678371.shtml",
    "official_announcement_direct_read": false,
    "official_announcement_block": "cwl.gov.cn 2027-01-01 再試仍 HTTP 403（网宿云安全平台封鎖）",
    "sources": [
     {
      "name": "杭州福彩官方開獎列表",
      "url": "https://www.hzfucai.net/kjgg/ssq",
      "covers": "期號/日期/紅藍號碼/銷量/一二三等獎注數，逐期連結 cwl.gov.cn 官方公告"
     },
     {
      "name": "500.com datachart",
      "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
      "covers": "獎池/一二等獎注數金額/銷量（第三方）"
     },
     {
      "name": "樂彩網 17500.cn",
      "url": "https://www.17500.cn/kj/detail-ssq-202626151.html",
      "covers": "投注總額/獎池/各獎級注數金額（第三方）"
     }
    ],
    "scoring_changed": false,
    "cumulative_changed": false
   },
   "official_recheck_2027_01_01": {
    "checked_at": "2027-01-01T10:25:00+08:00",
    "official_status": "cwl_blocked_403_filled_via_official_channels_and_multi_source",
    "note": "按用戶 2027-01-01 要求：官方封鎖就聯網搜尋其他可靠來源補齊，標明來源同核實程度，唔留空白。詳見 prize_verification_2027_01_01。",
    "scoring_changed": false,
    "cumulative_changed": false
   }
  }
 ],
 "backtest": {
  "window": {
   "from_issue": "2024145",
   "to_issue": "2026142",
   "draws": 300
  },
  "theory": {
   "avg_red_hits": 1.0909,
   "blue_hit_rate": 0.0625,
   "any_prize_rate": 0.0671,
   "total_combos": 17721088,
   "jackpot_probability": "1/17,721,088"
  },
  "strategies": {
   "A": {
    "n_tickets": 300,
    "avg_red_hits": [
     1.0433,
     0.051
    ],
    "blue_hit_rate": [
     0.0533,
     0.013
    ],
    "any_prize_rate": [
     0.06,
     0.0137
    ],
    "red_ge3_rate": [
     0.05,
     0.0126
    ],
    "prize_counts": {
     "五等奖": 3,
     "六等奖": 15
    }
   },
   "B": {
    "n_tickets": 300,
    "avg_red_hits": [
     1.01,
     0.0509
    ],
    "blue_hit_rate": [
     0.0533,
     0.013
    ],
    "any_prize_rate": [
     0.0567,
     0.0133
    ],
    "red_ge3_rate": [
     0.0633,
     0.0141
    ],
    "prize_counts": {
     "六等奖": 15,
     "五等奖": 2
    }
   },
   "C": {
    "n_tickets": 300,
    "avg_red_hits": [
     1.12,
     0.0529
    ],
    "blue_hit_rate": [
     0.08,
     0.0157
    ],
    "any_prize_rate": [
     0.0933,
     0.0168
    ],
    "red_ge3_rate": [
     0.0667,
     0.0144
    ],
    "prize_counts": {
     "六等奖": 23,
     "五等奖": 5
    }
   },
   "D": {
    "n_tickets": 300,
    "avg_red_hits": [
     1.0967,
     0.0506
    ],
    "blue_hit_rate": [
     0.06,
     0.0137
    ],
    "any_prize_rate": [
     0.0667,
     0.0144
    ],
    "red_ge3_rate": [
     0.0467,
     0.0122
    ],
    "prize_counts": {
     "五等奖": 6,
     "六等奖": 14
    }
   }
  },
  "random_simulation": {
   "RANDOM": {
    "n_tickets": 6000,
    "avg_red_hits": [
     1.093,
     0.0111
    ],
    "blue_hit_rate": [
     0.0663,
     0.0032
    ],
    "any_prize_rate": [
     0.0712,
     0.0033
    ],
    "red_ge3_rate": [
     0.057,
     0.003
    ],
    "prize_counts": {
     "六等奖": 374,
     "五等奖": 52,
     "四等奖": 1
    }
   }
  },
  "interpretation": "No reliable edge over theory/random in 300-draw expanding-window backtest; C is nominally highest but within about 1.6 standard errors on any-prize rate and should not be treated as predictive advantage.",
  "scored_comparison_2026_12_16": {
   "window": {
    "from_issue": "2024147",
    "to_issue": "2026144",
    "draws": 300,
    "paired_draws": 296
   },
   "avg_total_red_hits_per_draw": {
    "v1": 4.402,
    "v2_scored": 4.318,
    "theory": 4.364
   },
   "paired_diff_scored_minus_v1": {
    "mean": -0.085,
    "se": 0.106,
    "z": -0.8
   },
   "blue_hits": {
    "v1": 76,
    "v2_scored": 75,
    "expected": 74.0
   },
   "any_prize": {
    "v1": 80,
    "v2_scored": 83,
    "expected": 79.4
   },
   "framework_total_score_mean": {
    "v1": 77.36,
    "v2_scored": 89.36
   },
   "generation_failures": {
    "v1": 4,
    "v2_scored": 0
   },
   "demo_26145_total_score": {
    "v1": 72.2241,
    "v2_scored": 82.8526
   },
   "interpretation": "hit difference within noise; no edge claimed. v2 chosen for framework fidelity, determinism and zero generation-failure risk."
  }
 },
 "stats": {
  "draws": 3548,
  "red_chi_square_df32": 46.78,
  "blue_chi_square_df15": 8.08,
  "reds": [
   {
    "n": 1,
    "count": 684,
    "omission": 9,
    "last50": 7,
    "last100": 19
   },
   {
    "n": 2,
    "count": 670,
    "omission": 2,
    "last50": 11,
    "last100": 18
   },
   {
    "n": 3,
    "count": 646,
    "omission": 9,
    "last50": 5,
    "last100": 12
   },
   {
    "n": 4,
    "count": 636,
    "omission": 3,
    "last50": 13,
    "last100": 25
   },
   {
    "n": 5,
    "count": 637,
    "omission": 0,
    "last50": 10,
    "last100": 22
   },
   {
    "n": 6,
    "count": 676,
    "omission": 2,
    "last50": 8,
    "last100": 17
   },
   {
    "n": 7,
    "count": 663,
    "omission": 1,
    "last50": 8,
    "last100": 17
   },
   {
    "n": 8,
    "count": 653,
    "omission": 12,
    "last50": 1,
    "last100": 12
   },
   {
    "n": 9,
    "count": 659,
    "omission": 4,
    "last50": 9,
    "last100": 16
   },
   {
    "n": 10,
    "count": 661,
    "omission": 4,
    "last50": 14,
    "last100": 22
   },
   {
    "n": 11,
    "count": 619,
    "omission": 5,
    "last50": 10,
    "last100": 18
   },
   {
    "n": 12,
    "count": 629,
    "omission": 11,
    "last50": 6,
    "last100": 13
   },
   {
    "n": 13,
    "count": 649,
    "omission": 3,
    "last50": 13,
    "last100": 20
   },
   {
    "n": 14,
    "count": 699,
    "omission": 6,
    "last50": 11,
    "last100": 23
   },
   {
    "n": 15,
    "count": 624,
    "omission": 0,
    "last50": 10,
    "last100": 18
   },
   {
    "n": 16,
    "count": 624,
    "omission": 0,
    "last50": 8,
    "last100": 20
   },
   {
    "n": 17,
    "count": 679,
    "omission": 0,
    "last50": 10,
    "last100": 15
   },
   {
    "n": 18,
    "count": 673,
    "omission": 1,
    "last50": 7,
    "last100": 17
   },
   {
    "n": 19,
    "count": 650,
    "omission": 2,
    "last50": 10,
    "last100": 16
   },
   {
    "n": 20,
    "count": 661,
    "omission": 10,
    "last50": 10,
    "last100": 14
   },
   {
    "n": 21,
    "count": 600,
    "omission": 8,
    "last50": 8,
    "last100": 17
   },
   {
    "n": 22,
    "count": 692,
    "omission": 0,
    "last50": 14,
    "last100": 24
   },
   {
    "n": 23,
    "count": 606,
    "omission": 3,
    "last50": 6,
    "last100": 13
   },
   {
    "n": 24,
    "count": 620,
    "omission": 2,
    "last50": 8,
    "last100": 24
   },
   {
    "n": 25,
    "count": 629,
    "omission": 5,
    "last50": 6,
    "last100": 18
   },
   {
    "n": 26,
    "count": 685,
    "omission": 16,
    "last50": 9,
    "last100": 16
   },
   {
    "n": 27,
    "count": 661,
    "omission": 1,
    "last50": 12,
    "last100": 20
   },
   {
    "n": 28,
    "count": 587,
    "omission": 10,
    "last50": 6,
    "last100": 16
   },
   {
    "n": 29,
    "count": 603,
    "omission": 3,
    "last50": 9,
    "last100": 19
   },
   {
    "n": 30,
    "count": 650,
    "omission": 7,
    "last50": 15,
    "last100": 27
   },
   {
    "n": 31,
    "count": 609,
    "omission": 0,
    "last50": 9,
    "last100": 17
   },
   {
    "n": 32,
    "count": 669,
    "omission": 1,
    "last50": 10,
    "last100": 18
   },
   {
    "n": 33,
    "count": 585,
    "omission": 4,
    "last50": 7,
    "last100": 17
   }
  ],
  "blues": [
   {
    "n": 1,
    "count": 240,
    "omission": 10,
    "last50": 1,
    "last100": 6
   },
   {
    "n": 2,
    "count": 212,
    "omission": 11,
    "last50": 3,
    "last100": 9
   },
   {
    "n": 3,
    "count": 222,
    "omission": 1,
    "last50": 5,
    "last100": 8
   },
   {
    "n": 4,
    "count": 219,
    "omission": 32,
    "last50": 3,
    "last100": 10
   },
   {
    "n": 5,
    "count": 220,
    "omission": 15,
    "last50": 3,
    "last100": 9
   },
   {
    "n": 6,
    "count": 219,
    "omission": 42,
    "last50": 1,
    "last100": 2
   },
   {
    "n": 7,
    "count": 219,
    "omission": 53,
    "last50": 0,
    "last100": 4
   },
   {
    "n": 8,
    "count": 209,
    "omission": 0,
    "last50": 6,
    "last100": 9
   },
   {
    "n": 9,
    "count": 217,
    "omission": 27,
    "last50": 3,
    "last100": 5
   },
   {
    "n": 10,
    "count": 207,
    "omission": 6,
    "last50": 3,
    "last100": 3
   },
   {
    "n": 11,
    "count": 229,
    "omission": 19,
    "last50": 5,
    "last100": 9
   },
   {
    "n": 12,
    "count": 232,
    "omission": 2,
    "last50": 7,
    "last100": 9
   },
   {
    "n": 13,
    "count": 206,
    "omission": 3,
    "last50": 2,
    "last100": 4
   },
   {
    "n": 14,
    "count": 221,
    "omission": 5,
    "last50": 5,
    "last100": 5
   },
   {
    "n": 15,
    "count": 238,
    "omission": 20,
    "last50": 2,
    "last100": 5
   },
   {
    "n": 16,
    "count": 238,
    "omission": 43,
    "last50": 1,
    "last100": 3
   }
  ],
  "red_hottest": [
   [
    14,
    699
   ],
   [
    22,
    692
   ],
   [
    26,
    685
   ],
   [
    1,
    684
   ],
   [
    17,
    679
   ],
   [
    6,
    676
   ],
   [
    18,
    673
   ],
   [
    2,
    670
   ]
  ],
  "red_coldest": [
   [
    33,
    585
   ],
   [
    28,
    587
   ],
   [
    21,
    600
   ],
   [
    29,
    603
   ],
   [
    23,
    606
   ],
   [
    31,
    609
   ],
   [
    11,
    619
   ],
   [
    24,
    620
   ]
  ],
  "red_longest_omission": [
   [
    26,
    16
   ],
   [
    8,
    12
   ],
   [
    12,
    11
   ],
   [
    20,
    10
   ],
   [
    28,
    10
   ],
   [
    1,
    9
   ],
   [
    3,
    9
   ],
   [
    21,
    8
   ]
  ],
  "blue_longest_omission": [
   [
    7,
    53
   ],
   [
    16,
    43
   ],
   [
    6,
    42
   ],
   [
    4,
    32
   ],
   [
    9,
    27
   ],
   [
    15,
    20
   ],
   [
    11,
    19
   ],
   [
    5,
    15
   ]
  ],
  "red_last50_top6": [
   [
    30,
    15
   ],
   [
    10,
    14
   ],
   [
    22,
    14
   ],
   [
    4,
    13
   ],
   [
    13,
    13
   ],
   [
    27,
    12
   ]
  ],
  "sum_mean": 100.999,
  "sum_median": 101,
  "sum_p10": 74,
  "sum_p90": 128,
  "span_mean": 24.26,
  "avg_red_omission": 4.364,
  "avg_red_last50": 9.091,
  "avg_blue_omission": 18.062,
  "blue_omission_p75": 27,
  "omission_top8": [
   26,
   8,
   12,
   20,
   28,
   1,
   3,
   21
  ],
  "last50_top10": [
   30,
   10,
   22,
   4,
   13,
   27,
   2,
   14,
   5,
   11
  ],
  "prev_blue": 8,
  "distributions": {
   "sum": [
    {
     "range": "20-29",
     "count": 1
    },
    {
     "range": "30-39",
     "count": 1
    },
    {
     "range": "40-49",
     "count": 19
    },
    {
     "range": "50-59",
     "count": 64
    },
    {
     "range": "60-69",
     "count": 159
    },
    {
     "range": "70-79",
     "count": 317
    },
    {
     "range": "80-89",
     "count": 476
    },
    {
     "range": "90-99",
     "count": 625
    },
    {
     "range": "100-109",
     "count": 656
    },
    {
     "range": "110-119",
     "count": 543
    },
    {
     "range": "120-129",
     "count": 368
    },
    {
     "range": "130-139",
     "count": 200
    },
    {
     "range": "140-149",
     "count": 88
    },
    {
     "range": "150-159",
     "count": 26
    },
    {
     "range": "160-169",
     "count": 3
    },
    {
     "range": "170-179",
     "count": 2
    }
   ],
   "span": [
    {
     "range": "5-9",
     "count": 8
    },
    {
     "range": "10-14",
     "count": 123
    },
    {
     "range": "15-19",
     "count": 492
    },
    {
     "range": "20-24",
     "count": 1039
    },
    {
     "range": "25-29",
     "count": 1400
    },
    {
     "range": "30-34",
     "count": 486
    }
   ],
   "odd": [
    35,
    244,
    819,
    1254,
    866,
    285,
    45
   ],
   "zones": [
    [
     218,
     913,
     1280,
     856,
     245,
     33,
     3
    ],
    [
     221,
     901,
     1327,
     810,
     251,
     37,
     1
    ],
    [
     273,
     936,
     1311,
     788,
     219,
     20,
     1
    ]
   ]
  },
  "pairs_top12": [
   {
    "pair": [
     6,
     14
    ],
    "count": 136
   },
   {
    "pair": [
     1,
     22
    ],
    "count": 134
   },
   {
    "pair": [
     1,
     18
    ],
    "count": 130
   },
   {
    "pair": [
     20,
     26
    ],
    "count": 128
   },
   {
    "pair": [
     9,
     22
    ],
    "count": 127
   },
   {
    "pair": [
     2,
     17
    ],
    "count": 127
   },
   {
    "pair": [
     4,
     30
    ],
    "count": 126
   },
   {
    "pair": [
     8,
     17
    ],
    "count": 125
   },
   {
    "pair": [
     7,
     14
    ],
    "count": 125
   },
   {
    "pair": [
     14,
     27
    ],
    "count": 125
   },
   {
    "pair": [
     17,
     30
    ],
    "count": 124
   },
   {
    "pair": [
     14,
     30
    ],
    "count": 124
   }
  ]
 },
 "latest_draws": [
  {
   "issue": "2026151",
   "date": "2026-12-31",
   "reds": [
    5,
    15,
    16,
    17,
    22,
    31
   ],
   "blue": 8
  },
  {
   "issue": "2026150",
   "date": "2026-12-29",
   "reds": [
    5,
    7,
    15,
    18,
    27,
    32
   ],
   "blue": 3
  },
  {
   "issue": "2026149",
   "date": "2026-12-27",
   "reds": [
    2,
    6,
    17,
    19,
    24,
    27
   ],
   "blue": 12
  },
  {
   "issue": "2026148",
   "date": "2026-12-24",
   "reds": [
    4,
    13,
    19,
    22,
    23,
    29
   ],
   "blue": 13
  },
  {
   "issue": "2026147",
   "date": "2026-12-22",
   "reds": [
    9,
    10,
    17,
    19,
    29,
    33
   ],
   "blue": 12
  },
  {
   "issue": "2026146",
   "date": "2026-12-20",
   "reds": [
    2,
    11,
    13,
    15,
    25,
    31
   ],
   "blue": 14
  },
  {
   "issue": "2026145",
   "date": "2026-12-17",
   "reds": [
    4,
    9,
    10,
    14,
    22,
    32
   ],
   "blue": 10
  },
  {
   "issue": "2026144",
   "date": "2026-12-15",
   "reds": [
    10,
    13,
    27,
    30,
    31,
    32
   ],
   "blue": 8
  },
  {
   "issue": "2026143",
   "date": "2026-12-13",
   "reds": [
    7,
    15,
    17,
    21,
    27,
    30
   ],
   "blue": 14
  },
  {
   "issue": "2026142",
   "date": "2026-12-10",
   "reds": [
    1,
    3,
    5,
    15,
    21,
    22
   ],
   "blue": 8
  },
  {
   "issue": "2026141",
   "date": "2026-12-08",
   "reds": [
    10,
    15,
    20,
    28,
    32,
    33
   ],
   "blue": 1
  },
  {
   "issue": "2026140",
   "date": "2026-12-06",
   "reds": [
    1,
    6,
    7,
    10,
    12,
    18
   ],
   "blue": 2
  }
 ],
 "recent30": [
  {
   "issue": "2026151",
   "date": "2026-12-31",
   "reds": [
    5,
    15,
    16,
    17,
    22,
    31
   ],
   "blue": 8
  },
  {
   "issue": "2026150",
   "date": "2026-12-29",
   "reds": [
    5,
    7,
    15,
    18,
    27,
    32
   ],
   "blue": 3
  },
  {
   "issue": "2026149",
   "date": "2026-12-27",
   "reds": [
    2,
    6,
    17,
    19,
    24,
    27
   ],
   "blue": 12
  },
  {
   "issue": "2026148",
   "date": "2026-12-24",
   "reds": [
    4,
    13,
    19,
    22,
    23,
    29
   ],
   "blue": 13
  },
  {
   "issue": "2026147",
   "date": "2026-12-22",
   "reds": [
    9,
    10,
    17,
    19,
    29,
    33
   ],
   "blue": 12
  },
  {
   "issue": "2026146",
   "date": "2026-12-20",
   "reds": [
    2,
    11,
    13,
    15,
    25,
    31
   ],
   "blue": 14
  },
  {
   "issue": "2026145",
   "date": "2026-12-17",
   "reds": [
    4,
    9,
    10,
    14,
    22,
    32
   ],
   "blue": 10
  },
  {
   "issue": "2026144",
   "date": "2026-12-15",
   "reds": [
    10,
    13,
    27,
    30,
    31,
    32
   ],
   "blue": 8
  },
  {
   "issue": "2026143",
   "date": "2026-12-13",
   "reds": [
    7,
    15,
    17,
    21,
    27,
    30
   ],
   "blue": 14
  },
  {
   "issue": "2026142",
   "date": "2026-12-10",
   "reds": [
    1,
    3,
    5,
    15,
    21,
    22
   ],
   "blue": 8
  },
  {
   "issue": "2026141",
   "date": "2026-12-08",
   "reds": [
    10,
    15,
    20,
    28,
    32,
    33
   ],
   "blue": 1
  },
  {
   "issue": "2026140",
   "date": "2026-12-06",
   "reds": [
    1,
    6,
    7,
    10,
    12,
    18
   ],
   "blue": 2
  },
  {
   "issue": "2026139",
   "date": "2026-12-03",
   "reds": [
    2,
    8,
    15,
    16,
    23,
    32
   ],
   "blue": 3
  },
  {
   "issue": "2026138",
   "date": "2026-12-01",
   "reds": [
    2,
    14,
    19,
    21,
    24,
    27
   ],
   "blue": 10
  },
  {
   "issue": "2026137",
   "date": "2026-11-29",
   "reds": [
    2,
    7,
    9,
    12,
    18,
    29
   ],
   "blue": 12
  },
  {
   "issue": "2026136",
   "date": "2026-11-26",
   "reds": [
    9,
    11,
    22,
    27,
    30,
    33
   ],
   "blue": 5
  },
  {
   "issue": "2026135",
   "date": "2026-11-24",
   "reds": [
    2,
    10,
    16,
    22,
    26,
    30
   ],
   "blue": 8
  },
  {
   "issue": "2026134",
   "date": "2026-11-22",
   "reds": [
    4,
    5,
    10,
    17,
    21,
    32
   ],
   "blue": 8
  },
  {
   "issue": "2026133",
   "date": "2026-11-19",
   "reds": [
    7,
    10,
    11,
    14,
    21,
    26
   ],
   "blue": 13
  },
  {
   "issue": "2026132",
   "date": "2026-11-17",
   "reds": [
    5,
    9,
    13,
    17,
    18,
    21
   ],
   "blue": 11
  },
  {
   "issue": "2026131",
   "date": "2026-11-15",
   "reds": [
    1,
    10,
    19,
    26,
    31,
    33
   ],
   "blue": 15
  },
  {
   "issue": "2026130",
   "date": "2026-11-12",
   "reds": [
    1,
    2,
    6,
    16,
    20,
    28
   ],
   "blue": 2
  },
  {
   "issue": "2026129",
   "date": "2026-11-10",
   "reds": [
    3,
    9,
    16,
    20,
    25,
    30
   ],
   "blue": 5
  },
  {
   "issue": "2026128",
   "date": "2026-11-08",
   "reds": [
    5,
    6,
    10,
    25,
    27,
    30
   ],
   "blue": 11
  },
  {
   "issue": "2026127",
   "date": "2026-11-05",
   "reds": [
    13,
    14,
    19,
    25,
    29,
    32
   ],
   "blue": 12
  },
  {
   "issue": "2026126",
   "date": "2026-11-03",
   "reds": [
    9,
    10,
    13,
    22,
    29,
    32
   ],
   "blue": 12
  },
  {
   "issue": "2026125",
   "date": "2026-11-01",
   "reds": [
    4,
    6,
    10,
    15,
    26,
    27
   ],
   "blue": 11
  },
  {
   "issue": "2026124",
   "date": "2026-10-29",
   "reds": [
    3,
    11,
    17,
    22,
    23,
    29
   ],
   "blue": 9
  },
  {
   "issue": "2026123",
   "date": "2026-10-27",
   "reds": [
    4,
    5,
    20,
    21,
    26,
    30
   ],
   "blue": 12
  },
  {
   "issue": "2026122",
   "date": "2026-10-25",
   "reds": [
    1,
    2,
    4,
    17,
    19,
    30
   ],
   "blue": 9
  }
 ],
 "governance": {
  "approved_framework_version": "ssq-v2",
  "structural_review_required_each_draw": true,
  "user_instruction": "每次覆盤自動檢視各組結構，檢視優化需要，或更好的方向，如有，清楚跟我說明原因，再問我換唔換新方向",
  "user_instruction_at": "2026-12-14T00:13:21+08:00",
  "evidence_bar": [
   "definition compliance failure",
   "sustained deviation beyond noise with backtest support",
   "substantive repeatable backtest improvement",
   "clear D popularity-sharing calibration gain",
   "data/rules/baseline change making current settings inapplicable"
  ],
  "proposal_handling": "record pending_direction_proposal, do not apply; generate next picks with approved version; ask user 換/維持; silence is not approval",
  "implementation_error_exception": "fix generator to match definitions before next picks if not yet issued and disclose; ask first if fix would change already-issued picks user may have bought",
  "deep_review_every_reviewed_issues": 20,
  "approved_version_effective_from": "26146",
  "version_note": "26145 and earlier: ssq-v1. 26146 onwards: ssq-v2 (generation method only; thresholds unchanged). Cumulative performance tracked per version: v1 cumulative retained, v2 cumulative starts at 26146."
 },
 "pending_direction_proposal": null,
 "governance_baseline_check": {
  "checked_at": "2026-12-14T00:13:00+08:00",
  "scope": "SSQ v1 governance baseline before 26144 draw; reviewed issues=1 (26143), pending issue=26144",
  "cumulative_after_26143": {
   "tickets": 4,
   "total_red_hits": 4,
   "theory_total_red_hits": 4.3636,
   "difference": -0.3636,
   "blue_hits": 0,
   "theory_blue_hits": 0.25,
   "any_prize_tickets": 0,
   "theory_any_prize_tickets": 0.268,
   "per_strategy": {
    "A": {
     "red_hits": 0,
     "theory": 1.0909,
     "se": 0.8678,
     "z": -1.257,
     "blue_hit": false,
     "prize": null
    },
    "B": {
     "red_hits": 0,
     "theory": 1.0909,
     "se": 0.8678,
     "z": -1.257,
     "blue_hit": false,
     "prize": null
    },
    "C": {
     "red_hits": 2,
     "theory": 1.0909,
     "se": 0.8678,
     "z": 1.048,
     "blue_hit": false,
     "prize": null
    },
    "D": {
     "red_hits": 2,
     "theory": 1.0909,
     "se": 0.8678,
     "z": 1.048,
     "blue_hit": false,
     "prize": null
    }
   },
   "interpretation": "All per-strategy red-hit z values are within ±1.3 with only one ticket per strategy; total red hits 4 vs 4.3636 is well within random fluctuation. No sustained deviation evidence."
  },
  "pending_26144_structure": {
   "A": {
    "pass": true,
    "sum": 101,
    "odd": 3,
    "zones": [
     2,
     2,
     2
    ],
    "span": 25,
    "consecutive_pairs": 1,
    "blue_omission": 12
   },
   "B": {
    "pass": true,
    "avg_red_omission": 7.167,
    "threshold": 6.157,
    "margin": 1.01,
    "omission_top8_count": 4,
    "blue_omission": 45
   },
   "C": {
    "pass": true,
    "avg_red_last50": 11.667,
    "threshold": 11.364,
    "margin": 0.303,
    "last50_top10_count": 5,
    "blue_last50": 6,
    "watch": "narrow pass; monitor margin distribution in future reviews, do not change threshold post hoc"
   },
   "D": {
    "pass": true,
    "popularity_score": 0,
    "threshold_max": 2,
    "reds_ge_27": 4,
    "reds_gt_31": 1,
    "blue": 13,
    "previous_blue": 14
   },
   "cross_set": {
    "distinct_reds": 20,
    "minimum": 20,
    "distinct_blues": 4,
    "max_pairwise_red_overlap": 1,
    "watch": "distinct reds exactly at minimum; test distinct>=22 variant in future backtests before proposing any change"
   }
  },
  "backtest_reference": "v1 300-draw expanding-window backtest (2024145-2026142): A1.0433(SE0.0510), B1.0100(0.0509), C1.1200(0.0529), D1.0967(0.0506) vs theory1.0909; C any-prize +1.56SE not reliable after multiple comparisons.",
  "conclusion": "無需改方向",
  "reasons": [
   "26144 all definition checks pass",
   "26143 cumulative performance within noise (per-strategy |z|<=1.3, n=1 ticket each)",
   "v1 backtest shows no reliable edge or variant improvement beyond noise",
   "watch items only: C narrow margin +0.303 and distinct reds at minimum 20; these require future variant backtests, not an immediate direction change"
  ],
  "pending_direction_proposal": null
 },
 "definitions": {
  "sets": "每期四組（紅球 6/33 + 藍球 1/16）：A 均衡型（奇偶 3、總和 85–120、三區各有、跨度 ≥18）、B 遺漏型（平均遺漏達門檻、含遺漏首 8、藍球遺漏高）、C 近熱型（近 50 期平均達門檻、含近熱首 10、藍球近熱）、D 避熱門型（熱門度低、含大號、藍球避開熱門）；跨組每對重疊 ≤1、合共 ≥20 個不同紅球、四個不同藍球。",
  "review": "每期開獎後覆盤：逐組紅球命中同藍球、獎項、累計命中對理論值（每組每期紅球 1.0909、藍球 0.0625）、各組結構合規檢查（連達標邊際）、變體回測、數據完整性；方向變更要證據達門檻加用戶批准，唔自行改版。",
  "theory": "理論值：每組每期紅球命中 1.0909、藍球 0.0625、任何獎項 0.0671；四組合計紅球 4.3636。",
  "generation": "生成方法：26145 及之前用 SSQ v1（種子隨機抽樣，抽中候選入面揀最高分）；26146 起用 SSQ v2 純框架評分——枚舉全部 1,107,568 個紅球組合，逐一按同一套門檻同評分公式計分，揀證明到嘅全球最高總分四組，完全冇隨機成分、冇種子，重跑必得同一答案。門檻、評分公式、跨組規則、藍球規則同 v1 完全相同，v2 只改「點揀」。300 期配對回測：兩版命中差距喺噪音範圍（z −0.80），v2 框架總分每期必高過 v1 而且冇生成失敗。v2 已知性格：相鄰期號碼重複率高、distinct 紅球貼近下限 20，唔影響中獎概率。"
 }
};
