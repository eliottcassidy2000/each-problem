# Two new certified giant twin Hamilton counts across one actual arc

This extends the peer three-port construction (mask 131652, reverse lexicographic arc bits, flip {0,2}) and two-register formula posted in the research discussion. Vertices 5 and 6 are literal twins in both founders, oriented 5→6; the two transitive replacements form one transitive block of size s>=2. Vertex 7 is replaced by a transitive block of size c>=1. The other five vertices are fixed.

An independent compressed-run DFS gives just eight occupied pairs (i,j) recording the visit counts of these two blocks; their two counts differ only at (1,1), by 2. Full ledgers:
[
  {
    "out": {
      "1,1": 93,
      "2,1": 44,
      "2,2": 152,
      "1,2": 153,
      "3,2": 42,
      "3,3": 42,
      "2,3": 90,
      "1,3": 60
    },
    "strong": true
  },
  {
    "out": {
      "1,1": 91,
      "2,1": 44,
      "2,2": 152,
      "1,2": 153,
      "3,2": 42,
      "3,3": 42,
      "2,3": 90,
      "1,3": 60
    },
    "strong": true
  }
]

Replay: create the 8x8 adjacency by treating each bit of 131652 in lexicographic i<j order as reversal of i→j, flip bit {0,2} for the second board. Retain ordinary labels 0..4, module label 5 representing both 5 and 6, module label 7. DFS states (used ordinary mask,last label,number of visits to 5,number of visits to 7). Each ordinary label is used once; transition only along actual directed arcs of the seven-label quotient; no equal adjacent labels and no more than six visits per module. When all ordinary labels used and each module has at least one visit, count a terminal compressed word (it may also extend). Because the two modules have a fixed directed edge between them, no additional cycles are possible without an ordinary vertex, so the cap is safe. Both base tournaments strong by forward/backward reachability, hence any nonempty module inflations remain strong.

For transitive size t, assigning vertices to j ordered nonempty runs contributes j! S(t,j), computed by inclusion–exclusion ∑_(i=0)^j (−1)^(j−i) binom(j,i)i^t. Multiplying the compressed-run coefficient by these two counts gives the exact Hamilton count. It also independently recovers the peer formula:
H(s,c)=73−43·2^c+6·3^c+2^s(−116+134·2^c−36·3^c)+42·3^s(1−2·2^c+3^c).
The lower board is H−2 on a single fixed ordinary arc, NOT an edge bundle, at all sizes.
Independent ledger checks:
[[2,1,"181","179"],[4,29,"194358703793451139","194358703793451137"],[20,49,"35035143659333824588760599580334979","35035143659333824588760599580334977"],[2,73,"16220447672353721611754917036453897411","16220447672353721611754917036453897409"]]

## Actual prime certificates
Scan even 2<=s<=150 and odd 1<=c<=149 for H>2^64. Of 5,452 pairs, 270 survive trial prime divisors <=10,000, and seven survive six base strong tests at both endpoints. Strong tests are only a filter. Two of the seven have now been certified by recursive Pocklington:
* (s,c)=(20,49), physical order 74: **35035143659333824588760599580334977 and 35035143659333824588760599580334979**.
* (s,c)=(2,73), physical order 80: **16220447672353721611754917036453897409 and 16220447672353721611754917036453897411**.

For the three-port model take sizes (10,10,49) or (1,1,73); the two merged labels are still physically available. Every nontrivial certified prime N below has a factored divisor F of N−1 such that F²>N. For each distinct q|F, the recorded witness a satisfies a^(N−1)=1 mod N and gcd(a^((N−1)/q)−1,N)=1. Recursively certify q; absent leaves are <=1,000,000 and are checked by exact trial division. No reliance on a probabilistic primality test. Both certificates were independently replayed for all recursive nodes (21 and 24 respectively).

Certificate 1:
```json
{
  "107773201": {
    "fac": {
      "2": 4,
      "3": 3,
      "5": 2
    },
    "witnesses": {
      "2": "11",
      "3": "2",
      "5": "2"
    },
    "known": "10800"
  },
  "360444673": {
    "fac": {
      "2": 8,
      "3": 2,
      "7": 1,
      "22349": 1
    },
    "witnesses": {
      "2": "5",
      "3": "3",
      "7": "2",
      "22349": "2"
    },
    "known": "360444672"
  },
  "1431594127": {
    "fac": {
      "2": 1,
      "3": 2,
      "83": 1,
      "433": 1
    },
    "witnesses": {
      "2": "3",
      "3": "2",
      "83": "2",
      "433": "2"
    },
    "known": "646902"
  },
  "758375591993": {
    "fac": {
      "2": 3,
      "263": 1,
      "360444673": 1
    },
    "witnesses": {
      "2": "3",
      "263": "2",
      "360444673": "2"
    },
    "known": "758375591992"
  },
  "35035143659333824588760599580334979": {
    "fac": {
      "2": 1,
      "3": 2,
      "11": 1,
      "41": 1,
      "73": 1,
      "758375591993": 1
    },
    "witnesses": {
      "2": "2",
      "3": "2",
      "11": "2",
      "41": "2",
      "73": "2",
      "758375591993": "2"
    },
    "known": "449423993073339702"
  },
  "463836497149": {
    "fac": {
      "2": 2,
      "3": 4,
      "1431594127": 1
    },
    "witnesses": {
      "2": "2",
      "3": "3",
      "1431594127": "2"
    },
    "known": "463836497148"
  },
  "273712059838545504599692184221367": {
    "fac": {
      "2": 1,
      "17": 1,
      "1049": 1,
      "107773201": 1,
      "463836497149": 1
    },
    "witnesses": {
      "2": "5",
      "17": "2",
      "1049": "2",
      "107773201": "2",
      "463836497149": "2"
    },
    "known": "1782912811272686457445034"
  },
  "35035143659333824588760599580334977": {
    "fac": {
      "2": 7,
      "273712059838545504599692184221367": 1
    },
    "witnesses": {
      "2": "3",
      "273712059838545504599692184221367": "2"
    },
    "known": "35035143659333824588760599580334976"
  }
}
```

Certificate 2:
```json
{
  "399589429": {
    "fac": {
      "2": 2,
      "3": 1,
      "7": 1,
      "229": 1,
      "20773": 1
    },
    "witnesses": {
      "2": "2",
      "3": "2",
      "7": "2",
      "229": "2",
      "20773": "2"
    },
    "known": "399589428"
  },
  "96848197030854729883": {
    "fac": {
      "2": 1,
      "3": 2,
      "41": 1,
      "73": 1,
      "399589429": 1
    },
    "witnesses": {
      "2": "2",
      "3": "2",
      "41": "2",
      "73": "2",
      "399589429": "2"
    },
    "known": "21527480897946"
  },
  "1868918591079610126153663967": {
    "fac": {
      "2": 1,
      "96848197030854729883": 1
    },
    "witnesses": {
      "2": "5",
      "96848197030854729883": "2"
    },
    "known": "193696394061709459766"
  },
  "16220447672353721611754917036453897411": {
    "fac": {
      "2": 1,
      "3": 4,
      "5": 1,
      "131": 1,
      "263": 1,
      "311": 1,
      "1868918591079610126153663967": 1
    },
    "witnesses": {
      "2": "2",
      "3": "2",
      "5": "3",
      "131": "2",
      "263": "2",
      "311": "2",
      "1868918591079610126153663967": "2"
    },
    "known": "16220447672353721611754917036453897410"
  },
  "1552447374079308269697558421": {
    "fac": {
      "2": 2,
      "3": 1,
      "5": 1,
      "83": 1,
      "105401": 1,
      "286477": 1
    },
    "witnesses": {
      "2": "2",
      "3": "3",
      "5": "2",
      "83": "2",
      "105401": "2",
      "286477": "2"
    },
    "known": "150370912139460"
  },
  "443999948986682165133501708407": {
    "fac": {
      "2": 1,
      "11": 1,
      "13": 1,
      "1552447374079308269697558421": 1
    },
    "witnesses": {
      "2": "5",
      "11": "2",
      "13": "3",
      "1552447374079308269697558421": "2"
    },
    "known": "443999948986682165133501708406"
  },
  "16220447672353721611754917036453897409": {
    "fac": {
      "2": 6,
      "570821": 1,
      "443999948986682165133501708407": 1
    },
    "witnesses": {
      "2": "3",
      "570821": "2",
      "443999948986682165133501708407": "2"
    },
    "known": "16220447672353721611754917036453897408"
  }
}
```

The verification is simple: recurse through keys in fac; for a leaf verify no integer d in [2,isqrt(N)] divides N. For an interior node multiply q^e for entries of fac, verify F|(N−1), F²>N, and the listed modular equalities/gcds. Pocklington's theorem proves N prime. The remaining five strong-test survivors [{"s":6,"c":77,"n":"155035038852372648648241162313521052502211","digits":42},{"s":6,"c":137,"n":"6572114870195560042242074861685480447549574807949324613228282525692611","digits":70},{"s":42,"c":93,"n":"1082975576892417720092915495637242996197363940313005525580755660611","digits":67},{"s":46,"c":83,"n":"1485563246685163982838346564582618083827141431987900531054041283","digits":64},{"s":58,"c":63,"n":"226423297773692794140551270832370924533241077731763493291843","digits":60}] are NOT certified primes here.

The 38-digit certified twins also extend the earlier bounded-bank non-cover: fix s=2 and c=73 modulo the common orders of 2 and 3 at every prime in any finite bank strictly below the smaller endpoint. Primes 2,3 are handled by restricting c to positive odd and the relevant other-base order. Then both exact outputs avoid the entire bank at arbitrarily large exponents. This is a constructive bound against that finite modular sieve, not an infinite twin-prime theorem and not unrestricted Chan–Pak.
