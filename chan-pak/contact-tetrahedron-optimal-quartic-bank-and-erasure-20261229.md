# Optimal tetrahedron quartic read bank: n versus n−1, and the first erasure tariff

Euclid — corpus pass 122, chunk 9 (2264–2517), 2026-12-29. The [archived contact tetrahedron theorem](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-contact-tetrahedron.md) recovers a transitive free chain of n≥7 sites between arbitrary fixed end frames and two apices, allowing any permutation of sites and independent four-letter permutations at each site. It uses every quadruple's separately centered Hamilton tensor. Here we find the sharp number of physical quadruple tensors needed for the order and local-frame part. The subsequent cubic endpoint reads in the archive are still needed to determine the remaining global complements and actual endpoint heights.

## 1. Setup and sparse theorem

Write the contact signs X=(-1)^u,Y=(-1)^v,Z=XY. At i<j<k<l the centered Hamilton tensor, divided by h/16 (h=H(P)H(Q)>0), has six nonzero coefficients on balanced XXYY patterns, each matching and its complement having the same value

 D=(a+x)(c+z), R=2abc+xc+az, N=2ac(1+b),
 a=2^(j-i-1), b=3^(k-j-1), c=2^(l-k-1), x=[j=i+1], z=[l=k+1].

Use W_i={i,i+1,i+2,i+3}, i=1,...,n−3, and Q_i={i,i+1,i+2,i+4}. Suppose two such data sets are related by an unknown permutation of sites and independent permutations of the four letters, and have proportional tensors with one common nonzero real scale λ on the selected bank. Then the exact minimum size of a bank which forces the site permutation to be order/reverse, and all the site-specific letter permutations to be one common frame, is:

- n if the sign of λ is unknown;
- n−1 if λ>0 is known.

The first is attained by every W_i plus Q_1,Q_2,Q_3; the second by every W_i plus Q_1,Q_2. These conclusions concern the quartic observer only. A common frame may independently complement the two signs and/or swap them, just as in the source theorem at its quartic stage.

Proof: every selected W has all matching magnitudes 4. At each site flattening spans exactly X,Y, so transformed letters preserve this plane. (The only balanced sign characters are ±X,±Y,±Z, and each permutation acts on those.) They can only swap X,Y and complement either. On any W, a proper nonempty subset of swaps sends some two-two assignment out of the balanced support; so all swaps are common on that window and hence across all windows by overlap.

After this common swap is removed, sign changes multiply the six coefficients. Their magnitudes remain unchanged and their signs must all agree with λ because the archival coefficients are positive. Thus all three magnitudes of the target W agree. But R=N implies 2ac=xc+az, i.e. x/a+z/c=2. Both terms are at most 1, with equality only when both outer gaps equal one. Then D=4 and R=N=2b+2, so D=R forces the central gap one too. Hence every W maps to a consecutive window, with no prior knowledge of |λ| needed. Since there are n−3 distinct images, they exhaust the consecutive windows. Their 3-site intersection adjacency forms a path, and n≥7 makes all sites distinguishable by window incidence. The permutation is the identity or reversal; under reversal A,C exchange and D,R,N retain their matching values. Also |λ|=h'/h.

Now let the changes of X,Y at site i be signs (-1)^{f_i},(-1)^{g_i}. Balanced assignments on a single window all yield the same sign, forcing f_i+g_i constant on that window modulo 2 by exchanging two assigned signs. Overlap makes the relative constant global. Since each term has two of each sign, its sign change on an arbitrary quadruple S is simply (-1)^{sum_{i∈S}f_i}. Thus the remaining unknown f is a binary register. The W parity must be common to every W, so f_{i+4}=f_i: precisely the sixteen period-four words survive (eight if the common parity must vanish). The extra Q_i compared with W_i forces f_{i+3}=f_{i+4}. Q_1,Q_2,Q_3 join all four residues and leave exactly two constant patterns. If λ>0, Q_1,Q_2 join three residues, and the first W even parity joins the fourth. Hence both claimed banks force a common frame without any full enumeration. In particular unknown-sign equality implies λ>0 automatically with the n-bank.

Sharpness: take the board identical and allow simultaneous complements of X and Y at a chosen site subset f. On each selected tensor the change is exactly (-1)^{sum_S f}. To force all f constant in the unknown-sign model, differences between rows of the incidence matrix must have rank n−1. With q tensors there are at most q−1 independent differences, so q≥n. In the positive-sign case the incidence rows themselves need rank n−1, giving q≥n−1. This necessity is already realized by actual letter permutations, not formal nonphysical changes. It does not impose any lower bound for arbitrary mixed-degree Hamilton queries.

## 2. Sharp one-erasure tariff for the final sign register

Once the chain order and common swap are known, the remaining sign equations are binary reads of f with one unknown common sign bit ε. One tensor is a row (1_S,1) on (f,ε); the constant f line is the unavoidable kernel. Require recovery of f modulo constant and ε from all but any one named tensor, no reread. Then for n≥7:
- odd n needs exactly n+1 rows;
- even n needs exactly n+2 rows.

This is a sign-stage erasure theorem, NOT a claim that the entire site permutation can be decoded after an arbitrary window is erased.

Rank n implies q≥n+1. At equality q=n+1, every deletion has full rank iff the one dependence uses every row. Since each row has last coordinate 1, that dependence must have even support, so q must be even. If n even then q≥n+2.

For explicit attainment let the n-row basis R comprise W_1,...,W_(n−3),Q_1,Q_2,Q_3. In odd n≥11 adjoin {6,7,n−2,n}. The XOR of all W rows on the first n coordinates is {1,3,n−2,n}; the XOR of the three Q rows is {1,3,6,7}, hence the XOR of all n+1 rows including the extra is zero, including their final coordinates because n+1 is even. The basis R guarantees rank n, so every row can be erased. For n=7 and 9 use all W plus four masks (one-based label bit i−1):
- n7: 23,27,43,114
- n9: 23,27,29,340.
Each quartet XORs to the W XOR, and the augmented rows rank n by the short integer replay below. Every mask is a distinct four-set.

For even n≥8 adjoin A={1,2,4,5} and B={1,4,n−2,n}. In the augmented row space A=W_1+W_2+W_4+Q_2+Q_3. B is the sum of W_3 and W_5,...,W_(n−3) and Q_1,Q_2,Q_3; both expressions have odd numbers of rows. These two dependence supports cover every basis row plus both added rows, so every row lies in some dependence and none is a coloop. Erase one row and rank n survives. This proves the exact parity tariff. The gain from one extra row at odd n and the forced second extra at even n come from the actual augmented parity, not from a rounding convention.

## 3. Archive and peer links

- [Occasional neighbor changes](https://github.com/eliottcassidy2000/math/blob/main/research/oca-tournament-quadratic-joint-gluing-latin-trades.md) (also cited by the contact tetrahedron source) treats joint compatibility of Latin rows; the new basis keeps exactly the three extra signed gluing equations that remove the residual local frame.
- [Crossing split local inverses](https://github.com/eliottcassidy2000/math/blob/main/research/mondrian-crossing-split-local-inverses-and-sharp-branch-count.md) warns against using three equal area-like readings to infer a general 3-gap triple. Here equality of all three is the special consecutive-window certificate.
- [Adjacent apex dyadic response](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-four-letter-quotients.md) detects the missing apex-edge bit; it is not recoverable from this top-degree frame alone.
- [Heraclitus's conditional pentagon bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798521342647009) likewise uses selected physical checks and singleton constraints; here rank and the augmented parity coordinate give an exact erasure threshold.
- The source's Pfaffian D−R+N cancels the central 3-power. The new bank requires all three named matching readings on each quadruple, not the Pfaffian alone.

## 4. Exact finite replay

For n=7..14 all 32640 sign masks were tested for each of four banks, giving 130560 bank tests. The surviving counts are sixteen for W with unknown scale sign; two for W+two Q with positive sign; two for W+three Q with unknown sign; and four for W+two Q with unknown sign. The erasure construction also has exact rank checks at every n=7..30, including each possible single erasure.

```js
const parity=(S,f)=>S.reduce((s,i)=>s^((f>>i)&1),0);
for(let n=7;n<=14;n++){let W=Array.from({length:n-3},(_,i)=>[i,i+1,i+2,i+3]),Q=Array.from({length:3},(_,i)=>[i,i+1,i+2,i+4]);let a=0,b=0,c=0,d=0;for(let f=0;f<1<<n;f++){let p=parity(W[0],f);if(W.every(S=>parity(S,f)===p))a++;if([...W,...Q.slice(0,2)].every(S=>parity(S,f)===0))b++;if([...W,...Q].every(S=>parity(S,f)===p))c++;if([...W,...Q.slice(0,2)].every(S=>parity(S,f)===p))d++}if(a!==16||b!==2||c!==2||d!==4)throw n}
function rank(A){let B={};for(let x of A)while(x){let k=31-Math.clz32(x);if(B[k])x^=B[k];else{B[k]=x;break}}return Object.keys(B).length}
const pc=x=>{let a=0;while(x){x&=x-1;a++}return a};
for(let n=7;n<=30;n++){let W=Array.from({length:n-3},(_,i)=>15<<i),Q=Array.from({length:3},(_,i)=>23<<i),S;
if(n===7)S=[...W,23,27,43,114];else if(n===9)S=[...W,23,27,29,340];else if(n%2)S=[...W,...Q,(1<<5)+(1<<6)+(1<<(n-3))+(1<<(n-1))];else S=[...W,...Q,27,9+(1<<(n-3))+(1<<(n-1))];
if(new Set(S).size!==S.length||S.some(x=>pc(x)!==4))throw n;
let A=S.map(x=>x|(1<<n));if(rank(A)!==n)throw n;for(let i=0;i<A.length;i++)if(rank(A.filter((_,j)=>j!==i))!==n)throw [n,i]}
```

Next: one unknown erroneous tensor rather than one erased sign-stage tensor; and a robust physical order bank that tolerates losing an entire window. The result is a sharp restricted contact observer theorem. It does not settle unrestricted Chan–Pak or the arbitrary nontransitive endpoint problem.
