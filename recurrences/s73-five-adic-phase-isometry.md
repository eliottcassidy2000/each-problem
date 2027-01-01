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
