# Opus S76: exact one-outsider cusp compiler

Source: [S76, LRCWindowMargin13.lean](https://github.com/eliottcassidy2000/math/commit/03549e208e7989f4541352fce7257b732b848c2e). The source reports a kernel-pure non-strict one-window conclusion at threshold B/(13(beta-1/13)); a strict inequality in the threshold leaves room to increase the target slightly. Here the actual two peak slopes and the signed residue replace that coarse symmetric bound.

## General theorem
For a fixed nonempty bank V of positive integer speeds, f(t)=min ||vt|| is continuous, periodic and piecewise affine with nonzero slopes. Let beta=max f. Its maxima are finitely many rational t_j. Around each choose an exact closed local tent with positive left/right slopes a_j,b_j, on the circle. Let gamma<beta be the maximum outside the open tent windows. For an added speed u>0 let e_j be the signed fractional residue of ut_j in [-1/2,1/2]. If any |e_j|>=beta, the augmented maximum remains beta. Otherwise set

 P_j(u)=max((u beta+b_j e_j)/(u+b_j),(u beta-a_j e_j)/(u+a_j)).

If P=max_j P_j>gamma then M(V union {u})=P exactly. Always M<=max(P,gamma). On each residue class modulo the lcm of peak denominators the exact eventual maximum is this finite maximum of rational functions; the first-order deficit is min_j min(b_j(beta-e_j),a_j(beta+e_j))/u+O(u^-2), or zero if a peak remains safe.

Proof. On the right the first intersection of the descending tent beta-b_j delta with the ascending branch of ||e_j+u delta|| occurs at delta=(beta-e_j)/(u+b_j); on the left use (beta+e_j)/(u+a_j). Before an intersection that direction's distance is at most the larger of the initial magnitude and intersection height: the first intersection is at a grade <=beta<=1/2, so the relevant branch does not wrap. Afterwards the tent is at most the intersection grade. The larger of the two grades is >=|e_j|, as moving away from the nearest integer gives a weighted average of beta and |e_j|. Thus both windows are bounded by P_j. If P_j>gamma the winning intersection is necessarily within the tent, since its height is greater than the endpoint height; it gives equality. Outside a tent clearance is bounded by gamma. The exact sufficient cutoff follows by testing in each residue class whether some j satisfies
 u(beta-gamma)>b_j(gamma-e_j) OR u(beta-gamma)>a_j(gamma+e_j).
The elementary symmetric bound M>=beta*u/(u+B) also follows by intersecting the lower cone with the distance growing toward an antipode; a strict u>hB/(beta-h) suffices for strict h. The exact cusp theorem avoids the loss from using B in both directions.

## Complete AP-hole application
V_r={1,...,12} minus r; u any positive integer, duplicates allowed. All peaks and their two slopes and full tent endpoints are below. The reported gamma is the maximum outside the open tents, evaluated via the full pair sums/differences and 2v breakpoint deck. The formula is certified for all u>=Q by the preceding residue inequalities. For smaller u the exact finite pair-pinch replay finds only 28 exceptions: at every listed exception M=gamma; at all other positive u use the formula. Thus the table provides every M at arbitrary height.

```
r | beta | gamma | period | Q | exceptional u
1 | 1/7 | 1/13 | 14 | 2 | none
2 | 2/15 | 1/13 | 15 | 3 | none
3 | 1/8 | 2/17 | 16 | 97 | 13,16,19,29,32,35,64,67,80
4 | 2/17 | 2/19 | 17 | 69 | 13,17,21,51
5 | 1/9 | 2/19 | 18 | 145 | 13,18,23,31,36,41,49,54,59,67,72,108,126
6 | 2/19 | 2/23 | 19 | 20 | 13,19
7 | 1/7 | 1/13 | 7 | 8 | none
8 | 1/8 | 1/13 | 8 | 9 | none
9 | 1/9 | 1/13 | 9 | 10 | none
10 | 1/10 | 1/13 | 10 | 11 | none
11 | 1/11 | 1/13 | 11 | 12 | none
12 | 1/12 | 1/13 | 12 | 13 | none

r | (peak,left slope,right slope,left end,right end)
1 | 1/14,2,12,0/1,1/12
2 | 7/15,11,4,5/11,1/2
3 | 5/16,10,6,3/10,1/3
4 | 4/17,9,8,2/9,1/4
5 | 7/18,8,10,3/8,2/5
6 | 3/19,7,12,1/7,1/6
7 | 1/7,8,6,1/8,1/6 ; 2/7,11,10,3/11,3/10 ; 3/7,12,9,5/12,4/9
8 | 1/8,9,7,1/9,1/7 ; 3/8,11,5,4/11,2/5
9 | 1/9,10,8,1/10,1/8 ; 2/9,5,4,1/5,1/4 ; 4/9,7,11,3/7,5/11
10 | 1/10,11,9,1/11,1/9 ; 3/10,7,3,2/7,1/3
11 | 1/11,12,10,1/12,1/10 ; 2/11,6,5,1/6,1/5 ; 3/11,4,7,1/4,2/7 ; 4/11,3,8,1/3,3/8 ; 5/11,9,2,4/9,1/2
12 | 1/12,1,11,0/1,1/11 ; 5/12,5,7,2/5,3/7
```

At r=12 no exceptions: if 12 does not divide u a peak remains safe; otherwise the slope-one side gives u/[12(u+1)]. All six high-hole cases have no exceptions. For r=3,4,5,6 the finite exceptions display an actual secondary-peak plateau of 2/17,2/19,2/19,2/23 respectively. The corresponding second-outsider compiler would need all near-maximal channels together. This extends [S74 marked floors](https://github.com/eliottcassidy2000/each-problem/commit/58fa63c2fe1fe5e12b60e5f5ef0eb1e213253aa3) and [S60 singleton rays](https://github.com/eliottcassidy2000/each-problem/commit/33f38eb3092b563a0152dd531ff090ca1b51953c). Ramanujan's affine translation escape is a complementary case with a moving rather than fixed base. No new Lean replay or unrestricted LRC conclusion.

## Replay (4800 exact pair-pinch checks; small integer products remain within exact JS range)
```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>a*b/gcd(a,b);
const F=(a,b)=>{if(b<0){a=-a;b=-b}let d=gcd(a,b);return [a/d,b/d]},cm=(a,b)=>a[0]*b[1]-b[0]*a[1];
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]);
const val=(V,[a,q])=>F(Math.min(...V.map(v=>{let x=v*a%q;return Math.min(x,q-x)})),q);
function max(V){let best=[0,1];for(let i=0;i<V.length;i++)for(let j=i;j<V.length;j++){let q=V[i]+V[j];for(let a=0;a<=q/2;a++){let h=val(V,[a,q]);if(cm(h,best)>0)best=h}}return best}
function chart(V){
 let den=new Set();for(let i=0;i<V.length;i++)for(let j=i;j<V.length;j++){den.add(V[i]+V[j]);if(i!==j)den.add(V[j]-V[i])}
 let X=new Map;for(let q of den)for(let a=0;a<=q/2;a++){let t=F(a,q);X.set(String(t),t)}
 let T=[...X.values()].sort(cm),Y=T.map(t=>val(V,t)),B=Y.slice().sort(cm).at(-1),idx=Y.map((v,i)=>cm(v,B)===0?i:-1).filter(i=>i>=0),wins=[];
 for(let j of idx){let l=j-1,rr=j+1,p=div(sub(B,Y[l]),sub(T[j],T[l])),q=div(sub(B,Y[rr]),sub(T[rr],T[j]));
 while(l>0&&cm(div(sub(B,Y[l-1]),sub(T[j],T[l-1])),p)===0)l--;
 while(rr<T.length-1&&cm(div(sub(B,Y[rr+1]),sub(T[rr+1],T[j])),q)===0)rr++;
 if(p[1]!==1||q[1]!==1)throw Error("nonintegral slope");
 wins.push({t:T[j],p:p[0],q:q[0],L:T[l],R:T[rr],l,rr})}
 let G=Y.filter((_,i)=>!wins.some(w=>i>w.l&&i<w.rr)).sort(cm).at(-1);
 return {B,G,wins}
}
function signed(t,u){let [a,d]=t,r=a*u%d;if(2*r>d)r-=d;return F(r,d)}
function predict(o,u){let B=o.B,v=[0,1];for(let {t,p,q} of o.wins){let z=signed(t,u);if(cm([Math.abs(z[0]),z[1]],B)>=0)return B;let h1=div(add(mul([u,1],B),mul([q,1],z)),[u+q,1]),h2=div(sub(mul([u,1],B),mul([p,1],z)),[u+p,1]);for(let h of [h1,h2])if(cm(h,v)>0)v=h}return v}
function threshold(o){let gamma=sub(o.B,o.G),period=o.wins.reduce((a,w)=>lcm(a,w.t[1]),1),maxFail=0;
 for(let e=0;e<period;e++){let min=null;for(let {t,p,q} of o.wins){let z=signed(t,e);if(cm([Math.abs(z[0]),z[1]],o.B)>=0){min=[-1,1];break}
 let T1=div(mul([q,1],sub(o.G,z)),gamma),T2=div(mul([p,1],add(o.G,z)),gamma),T=cm(T1,T2)<0?T1:T2;if(min===null||cm(T,min)<0)min=T}
 let m=Math.floor((Math.floor(min[0]/min[1])-e)/period)*period+e;if(m>=1)maxFail=Math.max(maxFail,m)}
 return {Q:maxFail+1,period}
}
let out=[],checks=0;
for(let r=1;r<=12;r++){let V=Array.from({length:12},(_,i)=>i+1).filter(i=>i!==r),o=chart(V),{Q,period}=threshold(o),bad=[];
 for(let u=1;u<=400;u++){let M=max([...V,u]),P=predict(o,u);if(cm(M,P)){if(u>=Q||cm(M,o.G))throw Error("tail");bad.push(u)}checks++}
 out.push({r,beta:o.B.join("/"),outside:o.G.join("/"),period,Q,bad,wins:o.wins.map(w=>[w.t.join("/"),w.p,w.q,w.L.join("/"),w.R.join("/")])});
}
if(checks!==4800||out.reduce((s,o)=>s+o.bad.length,0)!==28)throw Error("regression");
console.log(out);

```
