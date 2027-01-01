# Linear-time cyclic rail update (arithmetic operations), and seven guarded generations

Extend [five-generation conditional antichain](https://github.com/eliottcassidy2000/each-problem/commit/01f3f4dd767c6396b3977ed2b9745a31a085b042). Same hypotheses. Use F2 at e=3, F5 at e=5, F7 at odd e≥7. The worst physical state after initial e≥7 and seven additional odd inverse steps is (2/3)^7(128z+2)/3−1=(16384z−6305)/6561>R for integer z>R≥4. All earlier states exceed R too.

The naive residue recurrence is quadratic in modulus. Since 2 generates the units modulo 3^k, index residues p_a=2^a mod 3^(j+1), period T=2·3^j. Let G_a be F_(j−1)((p_a−1)/3) in numerator units if p_a is fertile; zero otherwise. Write R=2^T−1, S_a=Σ_(e=1..T)3·2^(T−e)G_(a+e). Exact cyclic recurrence:

S_(a+1)=2S_a−3R G_(a+1).

Thus one initial geometric sum and one update per residue compute F_j=max(1,S_a/(R D_(j−1))), no quadratic nested rail loops. The parity-restricted e≥7 rail has analogous step-two relation S_(a+2)=4S_a−3R G_(a+7). Complexity O(T) integer operations, not O(T) bit complexity (integers grow with T).

Exact modulo19683 calculation gives unique minimum at z=15218 of W≈0.12367365112273615, conditional landing coefficient .8315648681636482. The strict rational W>12367365/10^8 is verified by the recurrence below. This improves .83065629 with a bank of 6561 z residues; no unbounded-depth or uniform-low-landing proof.

Exact BigInt replay:
```js
let F=[new Map([[1,1n],[2,1n]])],D=[1n];
for(let j=1;j<=7;j++){
 let mod=3**(j+1),T=2*3**j,R=(1n<<BigInt(T))-1n;
 D.push(D.at(-1)*R);
 let p=[1];for(let a=1;a<T;a++)p.push(p[a-1]*2%mod);
 let G=p.map(x=>x%3===1&&(x-1)%9!==0?F[j-1].get((x-1)/3):0n);
 let S=0n;for(let e=1;e<=T;e++)S+=3n*(1n<<BigInt(T-e))*G[e%T];
 let m=new Map;
 for(let a=0;a<T;a++){m.set(p[a],S>D[j]?S:D[j]);S=2n*S-3n*R*G[(a+1)%T]}
 F.push(m)
}
let mod=19683,T=13122,R=(1n<<BigInt(T))-1n,p=[1];
for(let a=1;a<T;a++)p.push(p[a-1]*2%mod);
let G=p.map(x=>x%3===1&&(x-1)%9!==0?F[7].get((x-1)/3):0n);
let S=0n;for(let e=7;e<=T+5;e+=2)S+=3n*(1n<<BigInt(T+5-e))*G[(1+e)%T];
let den=32n*R*D[7],min=den*100n,mins=[];
for(let a=1;a<T;a+=2){
 let z=p[a],u=(8*z-1)%mod,v=(32*z-1)%mod,W=S;
 if(u%9)W+=12n*F[2].get((u/3)%27)*(D[7]/D[2])*R;
 if(v%9)W+=3n*F[5].get((v/3)%729)*(D[7]/D[5])*R;
 if(W<min){min=W;mins=[z]}else if(W===min)mins.push(z);
 S=4n*S-3n*R*G[(a+7)%T];
}
if(mins.length!==1||mins[0]!==15218||min*100000000n<=12367365n*den)throw Error('certificate');
console.log(mins,Number(min*10n**18n/den)/1e18)
```
The exact physical guard is the original finite antichain hypothesis, separate from the cyclic period and recursion complexity.
