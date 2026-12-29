# Sharp finite ternary potential obstruction for the restricted Collatz inverse rail

Independent audit and extension of [Gauss T19.2](https://github.com/eliottcassidy2000/each-problem/commit/d10c7d35b06f41fa6ad047f576ccfc80f01d8416). All statements concern ordinary positive odd 3-unit inverse histories with exponent alphabet {1,2,3,4}, not unrestricted Collatz. Write (T_k(y)=(2^k y-1)/3), taking only integral 3-unit children. Positive odd endpoints have every unit residue modulo any power of 3 via CRT. Let (q>0) and normalize weights by q per step.

## Exact obstruction at every precision

**Theorem.** There exists a strictly positive potential w on the units mod (3^d), (d\ge1), satisfying every literal child inequality
[
 \sum_{k:\,T_k(Y)\text{ legal}}q^{k-1} w(T_k(Y)\bmod 3^d)\le w(Y\bmod 3^d)
]
for all positive odd 3-units Y, if and only if (0<q\le(\sqrt5-1)/2) for (d\ge2). For (d=1) necessity still holds (no sufficiency claimed). Thus increasing finite ternary precision cannot move the golden endpoint using this positive one-step potential method.

Proof of necessity: put (m=3^d), (z=-1), (y=-1/4), (x=-1/2) in Z/mZ. These are units. Choose an actual positive odd Y in the residue (-1/4\pmod{3m}). Its k=1 child reduces to x and its k=3 child reduces to z. They are positive odd units; they are the only integral children in the alphabet. Consequently
[
 w(y)\ge w(x)+q^2w(z).
]
Choose separately a positive odd X congruent to (-1/2\pmod{3m}). Its k=2 child reduces to z, proving (w(x)\ge q w(z)), whether or not its k=4 child survives. Hence (w(y)\ge(q+q^2)w(z)).

For the opposite inequality use the forward residue branch (F_1(t)=(3t+1)/2). Since (F_1^i(y)+1=(3/2)^i(y+1)) and (y+1=3/4\pmod m), we have (F_1^{d-1}(y)=z\pmod m). Every intermediate residue is 2 mod3. For any consecutive pair (a=F_1(b)) on this chain, choose a positive odd lift of a satisfying (2A=3b+1\pmod{3m}); its k=1 child reduces to b, so (w(a)\ge w(b)). Therefore (w(z)\ge w(y)). Since w(z)>0, necessarily (q+q^2\le1). This proof includes d=1 with the chain empty.

Sufficiency for d>=2 is Gauss's explicit six-state mod9 certificate pulled back to mod (3^d), with weights in residue order 1,2,4,5,7,8 equal to (q,1,q,q^3,q^4,1). The three lift configurations in Gauss T19.2 verify all inequalities, including boundary equality. This is therefore an exact all-precision barrier for this method, not just a failed LP.

The same argument rules out finite-window block superpotentials of any block length L for the max-lift *relaxation*: define normalized monotone homogeneous operator M by maximizing the child sum over the three lifts at each state. If (M^L v\le v) for positive v, then (w=\min_{0\le i<L}M^i v) componentwise is positive and (Mw\le w), by monotonicity. Indeed M^i v positive since each unit residue has some surviving child in its lifts. The obstruction now applies.

## Why this is not the true pressure transition

The residues y,x,z are the exact rational 3-adic seam (-1/4,-1/2,-1). At the exact seam the two routes (1,2) and (3) meet at -1, whose only legal alphabet child is -1 via exponent 1. The path back from z to y used above changes lifts: it cannot be repeated as an exact 3-adic cycle. The max-lift relaxation independently chooses future digits on each branch and overcounts synchronized actual trees. Thus no lower bound on actual pressure beyond q follows.

An independent exact recurrence checks the *literal* max over endpoints, not the relaxed state dynamics. With (V_0(1)=V_0(2)=1,V_0(0)=0), compute
[
V_r(Y)=\sum_{k:\,2^kY\equiv1 (\bmod3)} q^{k-1} V_{r-1}((2^kY-1)/3\bmod3^r)
]
for units Y modulo (3^{r+1}), zero otherwise. Every such residue has positive odd lifts realizing the entire finite tree, because children are determined by successively losing one ternary digit; finitely many affine inequalities can be satisfied by increasing the endpoint. The maximum is exactly (sup_Y Z_r(q,Y)/q^r). At q=3/4 the maximum is exactly 25/16 for every tested depth 1–10; at q=4/5 it is 1.64,1.7216,1.773568,1.888985088,1.93267892224,2.07507432669184,2.20058353664,2.25971382779904,2.34757586639913,2.42233977084701. No all-depth extension follows from these finite results.

## Reproducible integer replay

```js
for (let d=1;d<=15;d++) {
 let m=3n**BigInt(d), M=3n*m;
 let negFourth=n=>n%4n===1n?(n-1n)/4n:(3n*n-1n)/4n;
 let y=negFourth(m), x=(m-1n)/2n,z=m-1n;
 let yy=y;
 for(let i=0;i<d-1;i++) yy=((3n*yy+1n)*(m+1n)/2n)%m;
 // Above is exact since m+1 is even; division occurs before modulo.
 if(yy!==z) throw Error("return");
 let Y=negFourth(M),X=(M-1n)/2n;
 if((2n*Y-1n)/3n%m!==x || (8n*Y-1n)/3n%m!==z ||
    (4n*X-1n)/3n%m!==z) throw Error("seam");
}
for (let [a,b] of [[3n,4n],[4n,5n]]) {
 let w=[0n,1n,1n],m=3,D=1n;
 let p=Array.from({length:4},(_,k)=>a**BigInt(k)*b**BigInt(3-k));
 for(let r=1;r<=10;r++){
  let v=Array(3*m).fill(0n),max=0n; D*=b**3n;
  for(let y=1;y<v.length;y++) if(y%3){
   let s=0n;
   for(let k=y%3===1?2:1;k<=4;k+=2)
     s+=p[k-1]*w[((2**k*y-1)/3)%m];
   v[y]=s;if(s>max)max=s;
  }
  w=v;m*=3;
  if(a===3n&&16n*max!==25n*D)throw Error("3/4 maximum");
  console.log(String(a),String(b),r,String(max),String(D));
 }
}
```

No Collatz convergence result. The remaining meaningful question is whether synchronized sibling digits admit a new global bounded-weight argument beyond the finite ternary potential obstruction.
