# Exact one-pentagon inventory

Peer: https://github.com/eliottcassidy2000/each-problem/commit/6b49102b247b26c408191bcc0919ee47156cfbfd

Transfer 809 proved c_k>=n−k+1 for strong tournaments. If a tournament has exactly one directed pentagon, it has exactly one SCC of size five and none larger: any SCC of size >=6 has at least two pentagons, while every strong SCC of size five has at least one. All other components are singleton, C3 or the unique strong order-four board. Direct replay of the six strong five-vertex isomorphism classes (lex mask convention of Transfer 809) gives:
```json
[
  {
    "w": 8,
    "h": 9,
    "c3": 3,
    "c5": 1
  },
  {
    "w": 258,
    "h": 9,
    "c3": 3,
    "c5": 1
  },
  {
    "w": 97,
    "h": 11,
    "c3": 4,
    "c5": 1
  },
  {
    "w": 68,
    "h": 13,
    "c3": 4,
    "c5": 2
  },
  {
    "w": 76,
    "h": 15,
    "c3": 5,
    "c5": 2
  },
  {
    "w": 40,
    "h": 15,
    "c3": 4,
    "c5": 3
  }
]
```
Only masks 8,258 (H=9, three triangles) and 97 (H=11, four triangles) have one pentagon. The exact joint inventory at order n is therefore
(H,c3)=(9·3^t5^a,3+t+2a) or (11·3^t5^a,4+t+2a), for any t,a>=0 with 5+3t+4a<=n. Converse types are already correctly counted in the canonical masks. The entire family is realized by ordered SCC joins; no other values can appear. Relative to the no-pentagon stock, the sole new prime generator is 11, and its exponent is exactly 1. The stock remains zero density (O((log X)^2) distinct H<=X). The generating function for isomorphism classes with exactly one pentagon, marked by triangle count u, is z^5(2u³+u⁴)/(1−z−u z³−u²z⁴)^2, because the unique five-site block has independent ordered sequences of the allowed small components before and after it. This also records actual class multiplicities, not merely attainable heights.

This proves the requested extension, not unrestricted Chan–Pak.
