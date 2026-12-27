# Cofinite fresh no-drop join clocks for fixed gaps 4,8,16,32

A gap-preserving prelude is a pair of shortcut parity words of common length L and odd count h such that both have no-drop prefix slopes, and their receipts C_A,C_B satisfy C_A−C_B=d(3^h−2^L). They map an actual residue progression x,x+d to y,y+d. The [19-step preludes](https://github.com/eliottcassidy2000/each-problem/commit/dd6e5a909d15dab6e67444839b25d3c02ec37593) and [verified terminal joins](https://github.com/eliottcassidy2000/each-problem/commit/a3bf3b27e356560af1bde74fd656ac6ae5345fc4) can be combined with additional prelude lengths to obtain a **cofinite clock theorem**.

| gap | prelude lengths | semigroup conductor | terminal length | every join length >= |
|---:|---|---:|---:|---:|
| 4 | 11, 14, 17, 19, 20, 23, 24, 26, 27, 29, 32 | 22 | 34 | 56 |
| 8 | 19, 22, 30, 31 | 109 | 67 | 176 |
| 16 | 19, 30, 33 | 207 | 119 | 326 |
| 32 | 19, 30 | 522 | 228 | 750 |

The thresholds are sufficient, not claims all smaller lengths are impossible.

## Affine composition and freshness

For parity word b of length L with odd count h, T^L(x)=(3^h x+C_b)/2^L on its cylinder. Every prefix with length i and odds a has slope 3^a/2^i>=1 (the ballot rule), so every positive seed stays at least its own starting height throughout. There is exactly one residue class mod2^L for the given word, x≡−C_b*(3^h)^(-1) mod2^L.

For a prelude A,B with matched counts, the receipt equality implies that if x follows A, x+d has the correct B cylinder, and the output difference is d. Concatenate any finite sequence of preludes and one terminal join. Require the entire upper word, defining one residue class mod2^(total length). Induction at each checkpoint forces the lower word, preserves d until the terminal block and makes its final output equal to the upper. Positivity and no-drop slopes propagate.

At the same time within a prelude, meeting would force all later same-time states equal, contrary to the nonzero gap at its endpoint. At the terminal block the provided witness excludes an identical earlier same-time meeting on the cylinder (a replay at its original residue is enough for this claim). If any earlier same-time equality occurs it solves a nonidentical affine equation, so removes at most one progression parameter. At unequal times i≠j the slope coefficients differ by the 2-adic denominator exponent, because 3^a is odd. Thus each cross-arm unequal-time pair has at most one equality parameter. There are finitely many such pairs in the concatenated finite words. Discarding finitely many parameters leaves arbitrarily large positive fresh no-drop lifts. This is not an infinite positive orbit.

## Exact witness bank

Each row (d,L,h,A,B) satisfies the prelude receipt property.
| d | L | h | upper | lower |
|---:|---:|---:|---|---|
| 4 | 11 | 7 | 11011111000 | 11111010100 |
| 4 | 14 | 9 | 11011011111000 | 11111111000100 |
| 4 | 17 | 11 | 11011011101101010 | 11111111010010100 |
| 4 | 19 | 12 | 1101101111111100000 | 1111111100001011100 |
| 4 | 20 | 13 | 11011011010111110010 | 11111111110110000001 |
| 4 | 23 | 15 | 11011011010111011110010 | 11111111110110110000001 |
| 4 | 24 | 16 | 110110110101101101011110 | 111111111101110001001001 |
| 4 | 26 | 17 | 11011011010110111110110010 | 11111111110111001110000001 |
| 4 | 27 | 18 | 110110110101101101011011110 | 111111111101110001001100011 |
| 4 | 29 | 19 | 11011011010110110111101100110 | 11111111110111000110001011001 |
| 4 | 32 | 21 | 11011011010110110101101111001110 | 11111111110111000100110001101011 |
| 8 | 19 | 12 | 1110111011010011100 | 1111011110001101010 |
| 8 | 22 | 14 | 1110111001110011011100 | 1111011101110101100010 |
| 8 | 30 | 19 | 111011100101110111011010011100 | 111101110100111011110001101010 |
| 8 | 31 | 20 | 1110111010011011010110110110101 | 1111011111011111011000110011000 |
| 16 | 19 | 12 | 1111001101111010010 | 1111100111010011100 |
| 16 | 30 | 19 | 111100110101101101111101010010 | 111110011111101011001001011100 |
| 16 | 33 | 21 | 111100110101101101011011011010110 | 111110011111101011110010001101100 |
| 32 | 19 | 12 | 1101101101011110100 | 1101111101100011010 |
| 32 | 30 | 19 | 110110111001101101011101101100 | 110111111110111010100101101000 |

For a generator set with smallest length m, its Apéry bank gives the least reachable representative a_r of each residue class mod m. All integers >=max(a_r)−m+1 are in the semigroup. Exact banks (r=0,...,m−1):
- d=4: 0, 23, 24, 14, 26, 27, 17, 29, 19, 20, 32.
- d=8: 0, 96, 97, 22, 61, 62, 44, 83, 84, 66, 105, 30, 31, 127, 52, 53, 92, 74, 75.
- d=16: 0, 96, 192, 60, 99, 195, 63, 159, 198, 66, 162, 30, 126, 165, 33, 129, 225, 93, 132.
- d=32: 0, 210, 420, 60, 270, 480, 120, 330, 540, 180, 390, 30, 240, 450, 90, 300, 510, 150, 360.

Extra generators were found by receipt branch-and-bound. With p_j=min(floor(log2(3^j)),L−h+j), V=3^h−2^h, U=Σ2^p_j 3^(h−1−j), enumerate upper receipts C between V+d(3^h−2^L) and U and parity-decode C−d(3^h−2^L). Use the literal bitlength of 3^j for the logarithmic cap. Only successful witnesses enter the theorem. Search limits cannot affect the constructive bounds.

## Terminal witnesses and replay

The following x values and lengths determine terminal words by ordinary Collatz iteration; they have exact equal exits and no earlier cross-arm meeting at t=0, together with ballot slopes throughout. We use only witnesses, not the separate minimality claims.

- d=4, L=34, x=7435082747.
- d=8, L=67, x=9708606856027982055.
- d=16, L=119, x=302406575244608326866765741187197391.
- d=32, L=228, x=268110310415666258168556724542129648129563185180404946408800980900831.

```js
const preludes={"4":[{"L":11,"h":7,"upper":"11011111000","lower":"11111010100","C":"2903","C2":"2347","target":"556"},{"L":14,"h":9,"upper":"11011011111000","lower":"11111111000100","C":"34159","C2":"20963","target":"13196"},{"L":17,"h":11,"upper":"11011011101101010","lower":"11111111010010100","C":"387815","C2":"203515","target":"184300"},{"L":19,"h":12,"upper":"1101101111111100000","lower":"1111111100001011100","C":"961205","C2":"932593","target":"28612"},{"L":20,"h":13,"upper":"11011011010111110010","lower":"11111111110110000001","C":"4304671","C2":"2121683","target":"2182988"},{"L":23,"h":15,"upper":"11011011010111011110010","lower":"11111111110110110000001","C":"42657815","C2":"18816619","target":"23841196"},{"L":24,"h":16,"upper":"110110110101101101011110","lower":"111111111101110001001001","C":"161142853","C2":"56064833","target":"105078020"},{"L":26,"h":17,"upper":"11011011010110111110110010","lower":"11111111110111001110000001","C":"415467727","C2":"167342531","target":"248125196"},{"L":27,"h":18,"upper":"110110110101101101011011110","lower":"111111111101110001001100011","C":"1628543597","C2":"615732553","target":"1012811044"},{"L":29,"h":19,"upper":"11011011010110110111101100110","lower":"11111111110111000110001011001","C":"4358459207","C2":"1856896987","target":"2501562220"},{"L":32,"h":21,"upper":"11011011010110110101101111001110","lower":"11111111110111000100110001101011","C":"49070950783","C2":"24409407155","target":"24661543628"}],"8":[{"L":19,"h":12,"upper":"1110111011010011100","lower":"1111011110001101010","C":"1065865","C2":"1008641","target":"57224"},{"L":22,"h":14,"upper":"1110111001110011011100","lower":"1111011101110101100010","C":"12426449","C2":"7717129","target":"4709320"},{"L":30,"h":19,"upper":"111011100101110111011010011100","lower":"111101110100111011110001101010","C":"3757551203","C2":"3049394059","target":"708157144"},{"L":31,"h":20,"upper":"1110111010011011010110110110101","lower":"1111011111011111011000110011000","C":"15600932905","C2":"4886526881","target":"10714406024"}],"16":[{"L":19,"h":12,"upper":"1111001101111010010","lower":"1111100111010011100","C":"1139489","C2":"1025041","target":"114448"},{"L":30,"h":19,"upper":"111100110101101101111101010010","lower":"111110011111101011001001011100","C":"4048412395","C2":"2632098107","target":"1416314288"},{"L":33,"h":21,"upper":"111100110101101101011011011010110","lower":"111110011111101011110010001101100","C":"51437426243","C2":"21510728467","target":"29926697776"}],"32":[{"L":19,"h":12,"upper":"1101101101011110100","lower":"1101111101100011010","C":"1380277","C2":"1151381","target":"228896"},{"L":30,"h":19,"upper":"110110111001101101011101101100","lower":"110111111110111010100101101000","C":"4814593607","C2":"1981965031","target":"2832628576"}]};
const terminals=[{"d":4,"L":34,"x":"7435082747"},{"d":8,"L":67,"x":"9708606856027982055"},{"d":16,"L":119,"x":"302406575244608326866765741187197391"},{"d":32,"L":228,"x":"268110310415666258168556724542129648129563185180404946408800980900831"}];
function receipt(w){let C=0n,Q=1n,N=1n,h=0;
 for(let b of w){if(b==='1'){C=3n*C+N;Q*=3n;h++}N*=2n;
 if(Q<N)throw Error("bad slope");
 }return {C,Q,N,h};
}
function orbit(x,L){let w="",v=[x];for(let i=0;i<L;i++){let b=x&1n;w+=String(b);x=b?(3n*x+1n)/2n:x/2n;v.push(x)}
 receipt(w);return {w,v};
}
for(let [d,rows] of Object.entries(preludes)){
 for(let r of rows){let a=receipt(r.upper),b=receipt(r.lower);
 if(!(a.h===b.h&&a.N===b.N&&a.C-b.C===BigInt(d)*(a.Q-a.N)))throw Error("bad prelude")}
 let lens=rows.map(x=>x.L),m=Math.min(...lens),D=Array(m).fill(Infinity);D[0]=0;
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(isFinite(D[j]))for(let l of lens){let t=(j+l)%m;D[t]=Math.min(D[t],D[j]+l)}
 console.log(d,lens,D,Math.max(...D)-m+1);
}
for(let r of terminals){let a=orbit(BigInt(r.x),r.L),b=orbit(BigInt(r.x)+BigInt(r.d),r.L);
 for(let i=0;i<=r.L;i++)for(let j=0;j<=r.L;j++)
 if((a.v[i]===b.v[j])!==(i===r.L&&j===r.L))throw Error("bad terminal");
 console.log(r.d,r.L,a.v.at(-1).toString(),a.w,b.w);
}
```

Archive connections: [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) preserves the exact difference, [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) retains block order, and [physical free-gap lemma](https://github.com/eliottcassidy2000/math/commit/fc5e928aeb760dffeca6c0c0765fca5e5576f312) separates common gap from finite residue. The semigroup fills clock lengths after a finite conductor, not the positive seed axis, and does not yield divergence.
