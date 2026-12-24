# Rotation 258 — Opus S4c Claim B: marked path-slot reciprocity with a split/unsplit reflection

Historical [S4c Claim B](https://github.com/eliottcassidy2000/math/blob/3f8c8e676e3d224ffa1ee0d57ddd4c79db0b1122/00-navigation/SESSION-LOG.md) seeks alternating path-end reciprocity. The unmarked q-slot polynomial already obeys F_T(−q)=(-1)^n F_T(q), and [rotation245](https://github.com/eliottcassidy2000/each-problem/commit/5cf97b816294e4083f5f78108e0beab7553418c1) proves matrix Claim B. Here is a higher marked extension: reflection center is half the endpoint budget, and reflecting a slot with two fixed endpoints requires a split/unsplit pair of terms.

For a shape S having k prescribed labeled path slots, with l single-ended slots and d doubly ended slots (k=l+d), marks are distinct named vertices. A singly marked slot must start or end at its mark; a double-ended slot must start and end at its two marks in the named order. Let p=l+2d be the number of marks. For r>=k let G_S(r) count ordered covers by r path slots (empties allowed in the unmarked slots) with these fixed constraints. Extend G as a polynomial to every integer r by the formula below.

For J a subset of the d double-ended slots, define S^J by reversing the direction of every endpoint constraint, and for each double-ended a→b in J, split it into two prescribed slots, one ending at a and one starting at b. The slots can be assigned any fixed labeled order; counts do not depend on the order of the prescribed slots.

**Exact higher reciprocity**
G_S(r)=(-1)^(n+k) Σ_{J⊆[d]} (-1)^|J| G_{S^J}(p−r).

The argument p−r is common to EVERY term even though splitting changes the number of prescribed slots. This is an exact polynomial identity, not necessarily a positive combinatorial formula when p−r<k+|J|. For only single-end constraints it simplifies to
G_start^k(r)=(-1)^(n+k) G_end^k(k−r),
and mixed start/end constraints reverse simultaneously. The natural centered variable is 2r−p, not 2r. For an individual doubly ended slot, the correction is the two-single-slot register at argument 2−r. It cannot generally be omitted (already a single directed edge is a counterexample). With no marks this reduces to the familiar unmarked parity.

## Proof by squarefree resolvent

Let P=(I−XA)^−1X record all paths in commuting squarefree variables indexed by vertices, Q=P(−X), u=all-ones, F=1+u^T P u (the unmarked Hamilton series), S_a=e_a^T P u, E_a=u^T P e_a, P_ab=e_a^T P e_b. Coefficient [prod x_v] of
F^(r−k) times product of the required S_a, E_b, or P_ab
gives G_S(r), since products impose disjointness and remaining slots are labeled arbitrary paths. F has constant 1, and generalized powers with negative integers expand finitely, giving a polynomial in r. The reciprocal identity Q+P^T+Quu^TP^T=0 and its boundary contractions give:
F(−X)=F(X)^−1;
S_a(−X)=−E_a(X)/F(X), E_b(−X)=−S_b(X)/F(X);
P_ab(−X)=−P_ba(X)+E_a(X)S_b(X)/F(X).
The last identity is the exact split/unsplit correction. Substitute −X in the product for G. For a choice J of split terms, signs are (−1)^(l+d−|J|), the number of prescribed slots increases to k+|J|, and the common unmarked exponent is k−r−l−|J|=d−r−|J|. This equals (p−r)−(k+|J|), so the argument is the same p−r regardless of J. Extract the full squarefree coefficient: substitution gives (−1)^n, which proves the claimed formula directly. This is a finite version of a gluing operation whose arity is reflected across a fixed mark budget. It is not a construction of an absolute shtuka.

At n=2 with the direction a→b, count G_pair(r)=1 (both sites in one fixed slot). Converse intact count is 0, split count is 1 at every formal r; (−1)^(2+1)(0−1)=1. This demonstrates why complementing the path orientation alone cannot give the exact two-end law.

## Exact controls
Fifty seeded tournaments of orders 2–6, shape family single start, two singles, one double, mixed single+double, two double, two double+single; four actual r values per shape and negative/reflected polynomial powers included. All 960 integer full-coefficient tests pass.
```js
function mul(a,b,N){let c=Array(N).fill(0n);for(let m=0;m<N;m++)for(let s=m;;s=(s-1)&m){c[m]+=a[s]*b[m^s];if(!s)break;}return c;}function pow(f,r,n){let N=1<<n,u=f.slice();u[0]=0n;let p=Array(N).fill(0n),v=p.slice();p[0]=v[0]=1n;let C=1n;for(let k=1;k<=n;k++){v=mul(v,u,N);C=C*BigInt(r-k+1)/BigInt(k);for(let i=0;i<N;i++)p[i]+=C*v[i];}return p;}let seed=23452;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}let controls=0;for(let n=2;n<=6;n++){let N=1<<n;for(let t=0;t<10;t++){let A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=rnd(2);A[j][i]=1-A[i][j];}let P=Array.from({length:n},()=>Array.from({length:n},()=>Array(N).fill(0n)));function rec(s,a,b){P[a][b][s]++;for(let i=0;i<n;i++)if(!(s>>i&1)&&A[b][i])rec(s|1<<i,a,i);}for(let i=0;i<n;i++)rec(1<<i,i,i);let F=Array(N).fill(0n);F[0]=1n;let S=P.map(p=>p.reduce((a,b)=>a.map((x,i)=>x+b[i]),Array(N).fill(0n))),E=Array.from({length:n},(_,j)=>P.reduce((a,b)=>a.map((x,i)=>x+b[j][i]),Array(N).fill(0n)));for(let s of S)for(let i=1;i<N;i++)F[i]+=s[i];function G(slots,r){let z=pow(F,r-slots.length,n);for(let [a,b] of slots)z=mul(z,a===-1?E[b]:b===-1?S[a]:P[a][b],N);return z[N-1];}let shapes=[[[0,-1]],[[0,1]],[[0,-1],[-1,1]]];if(n>=3)shapes.push([[0,1],[2,-1]]);if(n>=4)shapes.push([[0,1],[2,3]]);if(n>=5)shapes.push([[0,1],[2,3],[-1,4]]);for(let sh of shapes)for(let r=sh.length;r<=sh.length+3;r++){let p=sh.reduce((s,[a,b])=>s+(a>=0)+(b>=0),0),D=sh.filter(([a,b])=>a>=0&&b>=0).length,sum=0n;for(let mask=0;mask<1<<D;mask++){let j=0,sg=1n,re=[];for(let [a,b] of sh){if(a>=0&&b>=0){if(mask>>j&1){re.push([-1,a],[b,-1]);sg=-sg;}else re.push([b,a]);j++;}else re.push([b,a]);}sum+=sg*G(re,p-r);}if(G(sh,r)!==BigInt((n+sh.length)%2?-1:1)*sum)throw Error("reciprocity");controls++;}}}return controls;
```

Archive roots S4c Claim B, [S245 matrix reciprocity](https://github.com/eliottcassidy2000/each-problem/commit/5cf97b816294e4083f5f78108e0beab7553418c1), [Gauss's unmarked cover coefficient lattice](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/gauss-chan-pak-cover-polynomial-exact-coefficient-lattice.md). Peer [S181 multiport correction](https://github.com/eliottcassidy2000/each-problem/commit/7f373d224dcce9601f0cdce23d0d45158cd56ff0) and [S266 SCC inverse](https://github.com/eliottcassidy2000/each-problem/commit/39c66b288dc9d2ae04ace42230c210a12bda9831) motivate preserving the number of marked endpoints under gluing rather than assuming all slots remain indivisible. S256 physical mark decoder is a simple one-port restriction. General physical realization of negative-reflection sums and unrestricted Chan–Pak remain open.
