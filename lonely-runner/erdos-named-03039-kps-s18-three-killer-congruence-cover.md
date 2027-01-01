# Named transfer 757 — KPS S18: exact three-killer congruence cover
Source logical index 3039, kps:2026-07-05:S18, [actual source commit](https://github.com/eliottcassidy2000/math/commit/565c62a8be0b6d75d336e312d444700277ef825a), [LRCClusterGcd.lean](https://github.com/eliottcassidy2000/math/blob/565c62a8be0b6d75d336e312d444700277ef825a/04-computation/lean/TournamentH7/TournamentH7/LRCClusterGcd.lean). Read the 356-line module (including interval count, round-classifier fibers, periodicity, cited-margin hypothesis and final casting). Source reports kernel-pure verification; not an independent Lean rerun. The proved lossy rung is (25−8|S|)d≤25(Σ_S |v|+|S|). The [previous transfer](https://github.com/eliottcassidy2000/each-problem/commit/14646bbec0037ea6284b00b1dcaa813663abca46) improved the sharp count; this transfer keeps the identities of covering residue classes, not just their cardinalities.

## Exact cover classification for at most three outside runners

Fix a positive integer d, any T-good base time t0, and all d translated times t0+j/d, 0≤j<d. Every velocity in T is divisible by d. Let B_w be the set of j where outsider w has distance strictly less than 2/25 from an integer. Write n_w=d/gcd(d,w), its actual phase order; signed velocities are allowed. Then B_w is periodic in j mod n_w, with the permitted residues being a multiplied/translated consecutive circular grid block, of size ≤ceil(4n_w/25). In particular a minimal-by-inclusion cover of the d translated sites by at most three such sets has *precisely* one of the following types:
- One set: n=1, covering every site.
- Two sets: n=(2,2), occupying opposite parity classes.
- Three sets: n=(3,3,3), occupying the three distinct classes mod 3; OR n=(2,4,4), with the order-2 set occupying one parity class and the two order-4 sets occupying the two separate residues of the opposite parity.

Proof. An order-one set is empty or full, so a minimal cover containing it is a singleton. For n≥2 the covered fraction is at most f(n)=ceil(4n/25)/n≤1/2, with equality only at n=2. For n≥3 it is ≤1/3, with equality only n=3: check n=3,4,5,6; for n≥7 use f(n)<4/25+1/n<1/3. Thus two sets covering all sites must both have order 2 and be disjoint. If three sets have no order-2 member, all three must have order 3 and be disjoint. If two have order 2, they are identical or already cover all; irredundance excludes either possibility. With exactly one order-2 set, restrict to its missing parity. This is a progression of step 2, and the phase order of w on it is m=n_w/gcd(n_w,2). The two remaining sets have m≥2 and must each cover precisely half of this progression. Hence m=2 for both. Since their original orders were not 2, both must have n_w=4. Their restricted masks cover opposite classes. Conversely, every listed pattern with the stated actual residues covers all sites. The proof also works for any strict bad arc of length ≤1/6 (replace the ceiling function accordingly). At exactly 1/6, use the strict inequality ceil(n/6)<n/6+1 for n≥7.

This is stronger than a divisor-size budget: for any d for which no outsider is divisible by d, **and** the outside order multiset has no (2,2), (3,3,3), or (2,4,4) submultiset, at every T-good time at least one translated point is good for all outsiders. E.g. with d odd not divisible by 3, the absence of a divisible outsider is sufficient. If the whole velocity bank is primitive and the cover at a given time requires all outsiders (one, two, or three), their orders have lcm d; thus d must be 1,2,3,4 respectively as above. Primitivity by itself does *not* force irredundancy; a third outsider can be redundant and have arbitrary order. None of this proves LRC(13) or a uniform lower bound on a physical retained good set. The cited-margin assumption remains wherever used to supply t0.

## Finite check in a deliberately larger mask model
For d≤16 enumerate all unit-stride circular blocks in each divisor n of d, of sizes 1 through ceil(4n/25). Pull back to Z/d. This includes every actual nonempty mask, and possibly additional shorter blocks. Enumerating minimal covers produces 16 singleton, 8 pair and 13 triple covers, exactly the classified forms (2,394,380 candidate triple checks, no larger-bank assertion).
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;let counts={one:0,two:0,three:0},tested=0;
for(let d=1;d<=16;d++){
 let full=(1<<d)-1,B=[];
 for(let n=1;n<=d;n++)if(d%n===0){
  let k=Math.ceil(4*n/25), masks=new Set();
  for(let a=0;a<n;a++)if(gcd(a,n)===1 || n===1)
    for(let b=0;b<n;b++)for(let z=1;z<=k;z++){
      let mask=0;for(let j=0;j<d;j++)if((a*j+b)%n<z)mask|=1<<j;masks.add(mask);
    }
  for(let mask of masks)B.push({n,mask});
 }
 for(let a=0;a<B.length;a++){let p=B[a];if(p.mask===full){if(p.n!==1)throw Error('single');counts.one++;continue}
 for(let b=a+1;b<B.length;b++){let q=B[b];if(q.mask===full)continue;let v=p.mask|q.mask;if(v===full){if(p.n!==2||q.n!==2)throw Error('pair');counts.two++;continue}if(v===p.mask||v===q.mask)continue;
 for(let c=b+1;c<B.length;c++){let r=B[c];tested++;if(r.mask===full||(p.mask|r.mask)===full||(q.mask|r.mask)===full||(v|r.mask)!==full)continue;
 let ns=[p.n,q.n,r.n].sort((a,b)=>a-b).join();if(ns!=="3,3,3"&&ns!=="2,4,4")throw Error(d+" "+ns);counts.three++;
 }}}
}
if(tested!==2394380||counts.one!==16||counts.two!==8||counts.three!==13)throw Error('census');
```

## Structural links
The atlas's [scalar project-zero target bank](https://github.com/eliottcassidy2000/math/commit/bfc301cd41b0f44cb745a5c7659c7d4c796c4e6d) has exactly one exposed residue at p=3 and a binary invisible jet: an observer's particular residue, not its total read count, is decisive. [Exact reflected progression folds](https://github.com/eliottcassidy2000/math/commit/0baba769757cec940c861d932f0c8b1ac1954012) pair opposite classes without filling holes. [The Pell square's true prime-power clock](https://github.com/eliottcassidy2000/math/commit/8cbe801a47a75d4252a65e59696523b2e9b30c7c) separates value period and flags; in this problem use d/gcd(d,2w) exactly after the half-coset restriction. Compare the recent peer regular K5 five-frame obstruction: every vertex must actually see all three row classes, not merely three distinct matrices. In this phase cover, the three-way obstruction also has an exactly recoverable named incidence pattern, before testing physical individual t0.
