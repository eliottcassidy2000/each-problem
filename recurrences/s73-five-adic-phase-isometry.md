# S73 source extension: full 5-adic isometry in each modulo-four recurrence phase

Source [S73 source broadcast](https://github.com/eliottcassidy2000/math/commit/196b74d9563912add077ba05b7155cb85a7e6b44), actual [five_mod_structure.py](https://github.com/eliottcassidy2000/math/blob/196b74d9563912add077ba05b7155cb85a7e6b44/04-computation/five_mod_structure.py) read all seven parts. It notes U_x=Fibonacci mod5 for x=1 mod5. The following stronger statement handles every precision and every such integral parameter, not merely the Q(sqrt5) discriminant tower.

Let U_0=0,U_1=1,U_(n+1)=U_n+x U_(n-1), integer x=1 mod5. Let M=[[1,x],[1,0]] and v=(1,0), so M^n v=(U_(n+1),U_n). Mod5 put J=M-3I. The characteristic polynomial reduces to (z-3)^2, so J²=0. Since 3 has order4 mod5, M^4=I+B mod5 where B=4*3³ J=3J; B²=0, Bv has second coordinate3, and MB=3B. Hence M has order20 mod5. For an integral lift put T=M^4-I, so T² divisible5. Expanding (I+T)^5 gives M^20=I+5T mod25, since T⁵ is divisible25 and other binomial terms beyond 5T vanish mod25. Consequently for every a>=1,
M^(4*5^a) = I+5^a B mod5^(a+1)
where B denotes its mod5 residue; the lift step follows by binomial expansion. This proves exact period 4*5^a mod5^a, since the previous power is not identity. The pair U_n,U_(n+1) has the same exact period: v,Mv are a basis.

Much more: if n,m>=0 with n=m mod4 then
v5(U_n-U_m)=v5(n-m)
(with infinity for equality).
For valuation0, U_n=n3^(n-1) mod5 (understood also n=0), and 3-phase is constant modulo4. For valuation a>=1, write n-m=4*5^a h with 5 not dividing h, after swapping indices if necessary. The matrix lift gives U_n-U_m=5^a h*3^m*3 mod5^(a+1), nonzero because 5 does not divide h. This is an isometry in every marked phase. In particular for each r mod4, as n ranges over the 5^a indices in that phase of one period, U_n runs through EVERY residue mod5^a exactly once. Unmarked, every residue occurs exactly four times, not just zero with rank of apparition5^a. This gives the uniform exact 5-power clock on the whole parameter family x=1 mod5; e.g. x=(5d²-1)/4 with odd d lies in it. No tournament extremality implication.

Additional source correction: the script's final statement that all five-vertex triangle counts are even is false; a directed triangle plus two ordered singleton vertices gives dc3=1, and strong five-boards can have dc3=3 or5. But dc3=3 really forces a directed 5-cycle: a nonstrong five-board has at most one nontrivial SCC, of size3 or4, and hence at most two directed triangles. Therefore dc3=3 makes the parent strong, and the simple cycle-insertion proof produces a 5-cycle. This excludes (dc3,dc5)=(3,0) structurally, without a census.

Replay the full isometry histogram at representative parameters (not used as proof):
```js
for(let x of [1,6,11,16,21,31])for(let a=1;a<=5;a++){
 let q=5**a,u=0,v=1,seen=Array.from({length:4},()=>new Set());
 for(let n=0;n<4*q;n++){seen[n%4].add(u);[u,v]=[v,(v+x*u)%q]}
 if(u!==0||v!==1||seen.some(s=>s.size!==q))throw Error("failed");
}
```

## Completed S73 source audit (all nine scripts)

Read each entire named script at archive commit 196b74d9563912add077ba05b7155cb85a7e6b44: the_role_of_five.py, five_recurrence_deep.py, five_mod_structure.py, five_forbidden_residues.py, seven_barrier_deep.py, five_as_bridge.py, five_recurrence_web.py, lucas_jacobsthal_bridge.py, five_synthesis.py (plus both messages in the historical commit). Distinguish exploratory numerology, finite census and actual claims. In particular:
- the_role_of_five.py incorrectly discards one directed orientation of each cyclic support using perm[1]>perm[-1], while five_recurrence_deep.py counts only whether a complementary five-site support has a Hamilton cycle, not its multiplicity. The full packing polynomial uses each actual directed cycle.
- A Paley QR_5 graph is undirected, not a tournament, as -1 is a square. The actual cyclic five-tournament has golden singular values as in the S71t correction.
- At x=11 the two roots are 3phi-1 and 2-3phi (not -3/phi); roots at x=2 are both rational so their exchange is not a nontrivial field automorphism of Q.
- H odd does not restrict H mod an odd modulus to odd residues. Evaluation at a primitive root modulo a prime does not recover the whole polynomial.
- The sequence crossing L(n)=J_2(n) holds at n=1 and5, not only5. Proof: compute through n6, then D_n=J_n-L_n=D_(n-1)+2D_(n-2)+L_(n-2)>0 inductively beyond6. The script's monotone ratio claim is unnecessary. F_n=n only at 0,1,5 by direct finite base and recurrence induction.
- For J_6(n)=F_(2n), direct check through n8 gives equality only n1,5 (and n0). On odd n>=5 the step-two J ratio (3*9^k+2*4^k)/(3*9^(k-1)+2*4^(k-1)) is increasing and >7, and on even n>0 the ratio (9^(k+1)-4^(k+1))/(9^k-4^k)>9. In contrast F_(m+4)/F_m<7 for even m>=2: Fibonacci doubling-step recurrence F_(m+4)=7F_m-F_(m-4) for m>=4, and direct m=2 check F6/F2=8 is an exception; use m>=6. Thus from n7 and8 the strict gap persists separately on each parity. These crossings are exact coincidences, not field isomorphisms.

### The mod-7 cyclotomic correction has three actual directed witnesses

The archived seven_barrier_deep.py falsely identifies H=P(2)=0 mod7 with divisibility of P(z) by z²+z+1. It SPLITS as (z-2)(z-4) over F7. Both evaluations must vanish for cyclotomic divisibility. Here are exact smallest-order witnesses (bit masks lex upper-triangle, bit1 means smaller label beats larger):
- n5 mask12: (c3,c5,c7,disjoint pairs)=(4,1,0,0), P=1+5z, H=11, P(4)=21. Thus only the 4-root vanishes, first possible at n5 (orders<=4 have only P=1+cz, c<=2).
- n7 mask179: (6,6,1,2), P=1+13z+2z², H=35, P(4)=85. Thus only the 2-root vanishes.
- n7 mask1328: (12,27,11,8), P=1+50z+8z², H=133, P(4)=329. Both roots vanish; P(z)=1+z+z² mod7.
Independent complete Hamilton subset DP over all orders <=6 gives H sets: n1,2 {1}; n3 {1,3}; n4 {1,3,5}; n5 {1,3,5,9,11,13,15}; n6 {1,3,5,9,11,13,15,17,19,23,25,27,29,31,33,37,41,43,45}. Hence the first 2-root and first double-root witnesses both occur at order7. All three cycle coefficient reads independently checked by rooted simple-cycle DFS, retaining multiplicities, not undirected reversals. For odd moduli the exact H count divisibility cannot be inferred merely from an irreducible polynomial analogy.

Replay DFS for the three masks:
```js
for(let [n,mask] of [[5,12],[7,179],[7,1328]]){
 let A=Array.from({length:n},()=>Array(n).fill(0)),k=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(mask>>k&1)A[i][j]=1;else A[j][i]=1;k++}
 let C=Array(1<<n).fill(0);
 function path(root,v,used,len){if(len>=3&&len%2&&A[v][root])C[used]++;
  for(let u=root+1;u<n;u++)if(!(used>>u&1)&&A[v][u])path(root,u,used|1<<u,len+1)}
 for(let r=0;r<n;r++)path(r,r,1<<r,1);
 let c1=C.reduce((a,b)=>a+b),c2=0;
 for(let u=1;u<1<<n;u++)for(let v=u+1;v<1<<n;v++)if(!(u&v))c2+=C[u]*C[v];
 console.log(n,mask,c1,c2,1+2*c1+4*c2,1+4*c1+16*c2)
}
```
Completed the marked 5-adic replay from the previous section (93,720 states across six parameters and five precisions).
