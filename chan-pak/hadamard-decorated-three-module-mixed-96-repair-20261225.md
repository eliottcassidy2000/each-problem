# Repair the two mixed-prime growing lanes with actual nontransitive stock

Follow-up to [the finite fibers modulo 96](https://github.com/eliottcassidy2000/each-problem/commit/c3a631be213df0a6fccab018e7fcc61204c26294). We can recover both 19 and 89 mod96 as infinite actual Hamilton-count rails, without changing the exterior seven-site founder. The price is that the distinguished arc response now becomes 22 or 10 instead of 2. This is a congruence repair, not an absolute inverse.

Use the lower founder from the [three-module proof](https://github.com/eliottcassidy2000/each-problem/commit/2068d2c8301b798de62073585dfffa3512c63deb). Keep module 2 transitive of size m, but put fixed tournaments X,Y at modules 3,4 respectively. For each fixed inserted tournament define P_j(X) as the number of ordered decompositions of its vertices into j nonempty directed paths. This is a physical endpoint-independent path-decomposition stock (not the odd-cycle pack polynomial). The quotient-visit counts are unchanged because every cross-module contact is uniform. For the p=1,2 slices C1,C2 given in the previous proof,
    H_low = 2^m P(X)^T C2 P(Y) + P(X)^T (C1-2C2)P(Y),
    H_high-H_low = 2 H(X)H(Y).
Here P(X)=(P_1,...,P_4)^T and H=P_1. This expression is exact for *arbitrary* fixed tournaments in these two modules. Each module's path order is retained and its disjoint pieces are assembled in the named quotient visits, so no counting over passive shapes.

Using the usual labeled mask convention (enumerate pairs i<j lexicographically, bit 1 means i->j), two small stocks are:

* 19 mod96: X on five sites mask 1011, P=(11,78,198,240), Y transitive three sites P=(1,6,6,0). Lower H=197548*2^m+8339, upper H=lower+22. For every odd m>=5, 2^m=32 mod96, and lower H=19 mod96.
* 89 mod96: X transitive four sites P=(1,14,36,24), Y on five sites mask1019, P=(5,54,174,240). Lower H=753516*2^m+25337, upper H=lower+10. For every even m>=6, 2^m=64 mod96, and lower H=89 mod96.

All these tournaments are strong, even if the internal stocks are not: the strong quotient furnishes paths between modules, and between two vertices of the same module one may leave and return through a simple quotient cycle. No new inter-module orientation was introduced.

The finite calculation explored the full stock vectors of labeled tournaments n<=5 (15 different vectors, with the last representative per vector retained). It is *not* claimed to minimize the physical total order. The following exact replay computes the path stocks, independent of the cached vectors:

```js
function ports(n,mask){
 let A=Array.from({length:n},()=>Array(n).fill(0)),e=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=mask>>e++&1;A[j][i]=1-A[i][j]}
 let d=Array.from({length:1<<n},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)d[1<<i][i]=1;
 for(let S=1;S<1<<n;S++)for(let i=0;i<n;i++)if(d[S][i])for(let j=0;j<n;j++)if(!(S>>j&1)&&A[i][j])d[S|1<<j][j]+=d[S][i];
 let H=d.map(row=>row.reduce((a,b)=>a+b)),P=[Array(1<<n).fill(0)];P[0][0]=1;
 for(let j=1;j<=4;j++){let q=Array(1<<n).fill(0);for(let S=1;S<1<<n;S++)for(let R=S;R;R=(R-1)&S)q[S]+=H[R]*P[j-1][S^R];P.push(q)}
 return P.slice(1).map(p=>p.at(-1));
}
const C1=[[89,89,24,0],[91,161,90,12],[24,90,90,24],[0,12,24,12]],
 C2=[[44,44,12,0],[44,78,44,6],[12,44,44,12],[0,6,12,6]];
for(let [X,Y] of [[ports(5,1011),ports(3,7)],[ports(4,63),ports(5,1019)]]){
 let a=0,b=0;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){a+=C2[i][j]*X[i]*Y[j];b+=(C1[i][j]-2*C2[i][j])*X[i]*Y[j]}
 console.log({X,Y,a,b,gap:2*X[0]*Y[0]});
}
```

Together with earlier periodicity census this proves that the transitive three-module family plus these two decorated rails hits every odd residue modulo 96 infinitely often. Since periodic tail formulas in the original family are only residue coverage, this does not supply exact target hit at a given large number. Also the decorated gap is not +2; a new balanced insertion is required if the constant gap is part of the design.

Archive themes: [ordered external path-cover response](https://github.com/eliottcassidy2000/each-problem/commit/314b3c3a146e44aadd00cd011ac8fb6cb8d51260) separates the endpoint kernel from a scalar H; [arbitrary substitution defect congruence](https://github.com/eliottcassidy2000/each-problem/commit/51171b27bbab9bd970f62feaef2e01d57cc1a281) keeps the seam under stock changes; [graded cancellation construction](https://github.com/eliottcassidy2000/each-problem/commit/4884336d114e55803756a956bc91642b44c882c9) motivates canceling the extra gap with another independently tunable port.
