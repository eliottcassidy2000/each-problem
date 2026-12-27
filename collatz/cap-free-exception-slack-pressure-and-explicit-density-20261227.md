# Cap-free sharp-exception pressure and explicit positive slack density
2026-12-27.

For a binary shortcut trace let U count overlapping 111 and V count overlapping 011011011. The 11-state suffix automaton with state strings
epsilon,1,11,0,01,011,0110,01101,011011,0110110,01101101
has potentials P=[0,3,6,1,4,7,2,5,8,3,6]. The nonnegative integer slack on bit b transition i->j is
s=P_j-P_i-(8b-5-5[111 ended]-[011011011 ended]).
Hence the total slack S_T satisfies S_T=5U+V-(8O-5T)+O(1), where O counts odd steps. In any nonrepeating positive shortcut orbit, along a polynomial-height prefix subsequence, O/T=alpha+O(log T/T), alpha=1/log_2 3, by exact log telescoping and the harmonic distinct-state bound.

**Theorem.** On any hypothetical nonrepeating orbit's polynomial-record subsequence where (5U+V)/T tends to its sharp symbolic lower density 8alpha-5, the record exponent is at least gamma=ln2/ln Lambda=7.229791989...; Lambda is the positive root
(8/9)^8 Lambda^-3+(256/243)^8 Lambda^-8+(128/243)^8 Lambda^-7=1.
In particular gamma>7.22. Further, on any polynomial-record subsequence M(T)<=T^7, the weighted exception density must exceed the symbolic minimum by at least 0.000405655... in the liminf, and on M(T)<=T^6 by at least 0.002794782... . These are cap-free necessary constraints, not evidence of an escaping orbit.

Proof. In the zero-slack transition graph every recurrent path returns to state 011011 along three elementary loops: 011 (3 bits, 2 odd), 01011011 (8 bits,5 odd), 1011011 (7 bits,5 odd). Directly following the 22 transitions verifies the list; all other vertices are transient or on one of these bounded loops. For each bit use weight exp(-8 lambda_b) where lambda_b=b ln3-ln2, and a factor q^s for slack penalty q in [0,1). Let K(q) be the resulting nonnegative transition matrix. On the zero-slack recurrent graph the renewal equation above is its spectral radius Lambda. Continuity as q->0 gives rho(K(q))->Lambda.

For any q>0 and x>rho(K(q)), the sum of path weights of length L over all 11 initial states is O_{q,x}(x^L) by finite-dimensional matrix powers (one may use Jordan form). Let L=ceil(log_2(M(T)+1)). First T length-L parity windows are distinct by the physical dyadic residue bijection. For each retain its actual incoming automaton state and sum log-slope d and slack s_w across its bits. This is a subset of all counted annotated paths. The uniform-start mean log-slope is O((log T)^2/T)=o(1) on a polynomial-height subsequence by exact odd-frequency balance and bounded shifting of marginals. Mean slack is L S_T/T+O(L^2/T) by the same shift argument (edge slack is uniformly bounded; the automaton state is retained). Jensen gives
T exp(-8*mean d + ln(q)*mean s_w) <= sum_all_path_weights <= C x^L.
Thus along any subsequence M(T)<=T^d,
liminf S_T/T >= (ln2/d-ln x)/ln(1/q) whenever the right side is positive. If S_T/T->0, take q->0 and x->Lambda to give gamma. At x=11007/10000 the zero-slack loop sum is <1 and (11007/10000)^361<2^50 by integer comparison, proving gamma>361/50=7.22.

For an explicit density certificate choose q=1/1000, x=1101/1000. Let v be the strictly positive integer vector
[107433821,3031257020,85527246227,367803769,10377623606,292803372859,1259166848,35527530446,1000000000000,4287392504,120969246399].
Then K(q)v<=x v componentwise by exact rational comparisons:
```js
const st=["","1","11","0","01","011","0110","01101","011011","0110110","01101101"],P=[0,3,6,1,4,7,2,5,8,3,6];
const v=[107433821,3031257020,85527246227,367803769,10377623606,292803372859,1259166848,35527530446,1000000000000,4287392504,120969246399].map(BigInt);
const D=3n**8n*1000n**6n;
for(let i=0;i<st.length;i++){
 let num=0n;
 for(const bit of ["0","1"]){
  let w=st[i]+bit,U=Number(w.endsWith("111")),V=Number(w.endsWith("011011011"));
  let j=st.map((s,k)=>[s,k]).filter(([s])=>w.endsWith(s)).sort((a,b)=>b[0].length-a[0].length)[0][1];
  let s=P[j]-P[i]-(8*Number(bit)-5-5*U-V);
  if(s<0)throw Error('slack');
  num+=v[j]*256n*(bit==="1"?1n:3n**8n)*1000n**BigInt(6-s)
 }
 if(num*1000n>D*1101n*v[i])throw Error('certificate')
}
```
This certifies weighted path sums O(x^L) directly, even if rho(K)=x. Substitute d=7,6 in the inequality to get the displayed positive densities. Since physical odd frequency tends to alpha, the additional slack density is exactly the excess weighted exception density over 8alpha-5 in the limit.

**Further conditional surcharge for eventual exact zero slack.** If after some finite position every edge has zero slack (stronger than mean slack zero), M(T)>=c T^gamma (log T)^(gamma/2). To see this, write each length-L path as bounded initial/final fragments and a sequence of the three loops. Normalize each loop's tilt weight by Lambda^length to obtain three strictly positive probabilities summing to 1. The tilted mass at fixed total length and fixed odd count is O(Lambda^L/sqrt L): group independent loop draws into groups of five. Flag a group if it is either [length-8 loop repeated four times, length-3 loop] or [length-7 loop repeated five times]. Both contain five loops of the same total length 35 but different odd counts 22 and25. Conditional on the flags and all unflagged draws, the flagged choices are independent Bernoulli with fixed nonzero parameter; their lengths coincide, so conditioning on a complete-group length does not reveal their odd counts. Every path of length L uses at least L/8 loops, so except an exponentially small event at least cL flagged complete groups occur (Chernoff on the first floor(L/40)-O(1) groups). To handle an incomplete final group, reveal its draws; the complete-group stopping location is determined by their lengths, not the flagged choices. The binomial point-mass bound O(L^-1/2) now applies uniformly in the target odd count; a bounded initial/final fragment changes only constants. The corresponding log-slope shells are a lattice of spacing ln3 at fixed bit length.

Since theta=-8, un-tilt these shell counts and sum the positive-part charge (1-d)_+ below log-slope 1; the factor exp(8d) makes the negative tail geometrically summable. The actual distinct-word mean d=o(1) supplies total charge >=T/2 on polynomial-height subsequences, so T<=C Lambda^L/sqrt L. Rearrange as in the earlier distinct-window height theorem. Larger heights are automatic. This is conditional on eventual exact slack zero, not just asymptotic minimum density. All statements allow arbitrary odd runs unless this explicitly stronger zero-slack condition is imposed.