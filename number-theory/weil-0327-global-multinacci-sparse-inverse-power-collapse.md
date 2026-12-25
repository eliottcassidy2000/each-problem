# S127 transfer 327/5415: global higher-order inverse-power sparse collapse via a two-adic gate

[Source S127](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session127_gsma_norm_collapse_20261031/README.md) leaves order 4 and 5 inverse-power sparsity open after a finite search through exponent 500. This result closes that restricted question for every k>=4 in its named power-basis ring, not the full binary Thue/Thue–Mahler classification.

Write R_k=Z[X]/(f_k), f_k=X^k-X^{k-1}-...-X-1, and alpha=X mod f_k. The ring is free on 1,alpha,...,alpha^{k-1} and alpha is a unit because the constant term is -1. The identity alpha^{k+1}=2alpha^k-1 implies alpha^{-k}=2-alpha. No assumption about the field degree is required in the quotient-ring proof.

**Theorem.** For k>=4, every h>=2 and every integer m,
 alpha^{-m} belongs to span(1,alpha) mod 2^h
 iff m is congruent to 0, k, or -1 modulo (k+1)2^{h-1}.
Moreover the exact order of alpha mod 2^h is (k+1)2^{h-1} for every h>=1 (the latter order statement also holds at k=3).
Consequently alpha^{-m} belongs to the exact integral lattice Z+Z alpha iff m is one of {-1,0,k}. In particular the only positive inverse-power sparse hit is m=k. For the real-field power bases at k=4,5 (irreducibility established in the source), this is a global exact classification, no exponent cutoff. It does not classify arbitrary sparse units not in the cyclic alpha orbit.

## Proof
Over F2, alpha^{k+1}=1 and alpha^j for j=0,...,k-1 are distinct basis vectors, while alpha^k=1+alpha+...+alpha^{k-1}. Thus alpha has order exactly k+1 mod2, and the only possible residues for inverse-power sparsity are m=0,k mod k+1 (for k>=3).

Let P_h=(k+1)2^{h-1}. By the exact identity,
 alpha^{-P_1}=-(1-2alpha^k)^(-1) = 1+2 beta_1 mod4,
 beta_1=1+alpha^k mod2.
The vector beta_1 is nonzero, so the order doubles at mod4. Its high-coordinate projection is nonzero since alpha^k is the sum of all basis vectors. Therefore m=P_1 is not sparse mod4. Within the m=k mod P_1 class there are exactly two lifts, namely k and -1 mod P_2, and both are exactly sparse by alpha^{-k}=2-alpha and alpha^{-(-1)}=alpha. Along with 0, these give the three residues mod4.

Now square the preceding identity modulo8. The leading vector is
 beta=beta_1+beta_1^2=alpha^k+alpha^{2k}=alpha^k+alpha^{k-1}
     =1+alpha+...+alpha^{k-2} mod2.
Thus alpha^{-P_2}=1+4 beta mod8. Since beta is nonzero, the order doubles again. For h>=2, squaring 1+2^h beta mod2^{h+1} gives 1+2^{h+1} beta mod2^{h+2}; the square term has valuation 2h>=h+2. Inductively the order is P_h and alpha^{-P_h}=1+2^h beta mod2^{h+1} for every h>=2.

Induct on precision for the sparse residues. Each passing residue mod P_h has two lifts mod P_{h+1}; choose its actual representative r in {0,k,-1}, whose value alpha^{-r} is exactly linear. The other lift multiplies it by 1+2^h beta mod2^{h+1}. This produces a nonzero high coefficient: if r=0, beta contains alpha^2 for k>=4; if r=k or -1, alpha^{-r} equals alpha mod2, and alpha*beta=sum_{j=1}^{k-1}alpha^j contains alpha^2. Hence the other lift is rejected at the next precision. This proves the exact three classes at every level. For fixed integer m, take h with P_h>|m|+k+1; membership in one of the three congruence classes for every h now forces m=0,k,-1. Conversely these are exactly sparse. QED.

The cubic case fails at the precise gate: beta=1+alpha has no high coordinates, permitting additional lifts above residue zero. This supplies a structural distinction from the exceptional exponent 16 without using the global cubic classification. For k=3 the exact modular passing counts at h=1,...,10 are 2,3,4,4,6,10,10,10,10,10, unlike the stable three-state bank for all k>=4. No claim about full cubic modular classes is needed.

## Reproducible controls
For k=3,...,10 and h=1,...,10 the entire actual finite inverse-power period was scanned using the shift rule, not a fitted integer search. Every k>=4 has the exact stated three residues for h>=2; all periods agree with P_h.
```js
for(let k=3;k<=10;k++)for(let h=1;h<=10;h++){
 let mod=2**h,st=Array(k).fill(0);st[0]=1;let t=0,passing=[];
 do{if(st.slice(2).every(x=>x===0))passing.push(t);
 let v=st[0];st=Array.from({length:k},(_,i)=>(i<k-1?st[i+1]-v+mod:v)%mod);t++;
 }while(st[0]!==1||st.slice(1).some(x=>x));
 if(t!==(k+1)*2**(h-1))throw Error('period');
 if(k>=4&&h>=2&&String(passing)!==String([0,k,t-1]))throw Error('gate');
}
```
80 full cyclic period sweeps. The proof is independent of this finite replay. This supplies the missing all-exponent exclusion in the stated cyclic source architecture. The general norm-one or S-unit problem remains open.
