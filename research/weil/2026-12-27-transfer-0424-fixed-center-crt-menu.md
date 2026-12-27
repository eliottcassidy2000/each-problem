# Transfer 424 (S216): exact CRT coverage of the eleven-context fixed-center gate bank

[S216](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/README.md) proves eleven fixed strong contexts G_d with H(G_d[U])=36 Q_U(2)+d H(U), d=-7,-5,...,13, for every nonempty U. Combine with the four-site seed D from transfer423 (H,Q2)=(5,32) and the transitive five-site seed (1,32). Let U be an order join of m>=1 slots, j of type D and m-j transitive five-site. Then H(U)=5^j, Q_U(2)=32^m by multiplicativity. Thus the following are all literal strong Hamilton counts:
N_{m,j,d}=36*32^m+d*5^j, 0<=j<=m, d in the eleven-element menu.

For modulus M=2^a 3^b, a,b>=3, let C=36*32^m and H_0=<5> in U(M). By elementary orders ord_(2^a)(5)=2^(a-2) and ord_(3^b)(5)=2*3^(b-1), L=ord_M(5)=2^(a-2)*3^(b-1). For m>=L-1 the j-bank covers H_0 exactly; all offsets N-C are d times it.

**Full classification:** among odd residues modulo M, exactly 43/54 occur as N. This is not a statement of natural count density.
- For v_3(N-C)=0 all units occur. H_0 has index four in U(M), and d=1,-1,7,-7 represent four distinct cosets: powers5 are 1 mod4, and their mod8 phase 1 or5 determines the mod3 sign 1 or2. The four representatives are distinguished by these two quotient bits.
- For v_3(N-C)=1, the only d are ±3. Divide offset by3 and reduce modulo 2^a 3^(b-1) (division in 2-adic component uses inverse of3). Now two of four cosets, exactly half the unit layer, occur.
- For v_3(N-C)=2, only d=9; divide by9 to obtain exactly one of four cosets in U(2^a3^(b-2)). A quarter of that unit layer occurs.
- For offsets divisible by27 none occurs; no d is divisible by27.

Relative to all M/2 odd residues the layer masses are 2/3, 1/9, 1/54 and zero, summing to 43/54. Every class is actually realized by a physical board at the same fixed center C; the missing classes for this bank cannot be filled by simply increasing j past the complete period at that center. More particularly **all odd dyadic residues are realized**, and all simultaneous dyadic/ternary units relative to the center. So marginal dyadic completeness and full unit CRT completeness still leave explicit nonunit gaps. Full modulo 2^a alone requires only m>=2^(a-2)-1 using d=±1. The construction does not imply contiguous intervals of actual Hamilton counts; for each fixed m it has at most 11(m+1) offsets and many physical gaps.

Three archive lenses: [signed 23/89 clock blocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md), [Farey product vs forbidden minors](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48144-L48150), [two-root systems registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa). Peer [exact all-height necessary sieve](https://github.com/eliottcassidy2000/each-problem/commit/52e8448e63f1c9623bba7a72db08cc38d914f3d0) keeps named modulus classes, rather than an unconditional occupancy estimate.

Replay 18 modulus pairs and 70434 distinct covered offsets.
```js
let checks=0;
for(let a=3;a<=8;a++)for(let b=3;b<=5;b++){
let M=2**a*3**b,L=2**(a-2)*3**(b-1),S=new Set(),D=[-7,-5,-3,-1,1,3,5,7,9,11,13],u=1;
let count=[0,0,0,0];for(let j=0;j<L;j++){for(let d of D)S.add((d*u%M+M)%M);u=u*5%M;}
for(let x of S){let v=0,y=x;while(y%3===0&&v<3){v++;y/=3}count[v]++;}
let total=M/2;if(S.size*54!==43*total||count[0]!==2*total/3||count[1]!==total/9||count[2]!==total/54||count[3])throw Error([a,b,count].join());checks+=S.size;}
console.log({checks})
```
