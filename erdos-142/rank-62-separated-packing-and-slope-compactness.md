# Erdős #142: rank-62 packing, and the finite-density limit of the same mechanism

This extends the position-sensitive [packing argument in the dossier](https://github.com/0thernes/erdos-142-frontier-dossier/blob/f3efc06f6585cb3b85fdb561535009dcada9163b/lab/orbit_transfer/Packing.tex). It is a new exact bound on actual triple-free sets, not a substitute for [the two signed means](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).

## Exact finite bound

Let L_m be the least span x_m of a nondecreasing integer list 0=x_0≤…≤x_m with x_i+x_(i+2d)≠2x_(i+d) at all equally spaced indices. Exhaustive checked recursion gives L_32=35, L_47=54, L_62=73. Rank 32 is the first rank with L_m>m. All exact minima, beginning with m=0 and ending at 63:

    0, 0, 1, 1, 3, 3, 4, 4, 7, 8, 8, 9, 10, 11, 11, 12, 15, 17, 17, 19, 20, 21, 21, 23, 24, 25, 26, 27, 28, 28, 30, 31, 35, 37, 37, 39, 40, 41, 42, 44, 45, 46, 47, 48, 48, 50, 52, 54, 54, 56, 57, 58, 58, 60, 61, 62, 63, 64, 65, 65, 69, 71, 73, 73

For rank 62, a literal witness is

    0, 0, 1, 1, 3, 3, 4, 4, 7, 8, 8, 10, 10, 11, 11, 17, 17, 19, 19, 20, 20, 22, 22, 25, 26, 26, 28, 28, 29, 29, 31, 40, 41, 41, 43, 43, 44, 44, 46, 49, 49, 50, 50, 52, 52, 53, 53, 59, 59, 61, 61, 62, 62, 64, 64, 67, 68, 68, 70, 70, 71, 71, 73

**Transfer.** If z_0<…<z_m are members of a 3-AP-free integer set and adjacent distances are at least n, then x_i=z_i−z_0−in satisfies the list conditions. Hence z_m−z_0≥mn+L_m. Successively choose the least remaining element and erase its length-n forward interval. Each choice erases at most r_3(n). More than m r_3(n) elements would supply m+1 such separated choices, impossible in an interval of size mn+L_m. Consequently, for all positive m,n,

    r_3(mn+L_m) ≤ m r_3(n),
    r_3(mn+73 floor(m/62)+L_(m mod 62)) ≤ m r_3(n).

The second inequality uses superadditivity L_(a+b)≥L_a+L_b, since each consecutive sublist after recentering is admissible. It applies to all m, not just the computed range. For example, taking m=n−1 yields

    r_3(n² + floor(11n/62) − 74) ≤ (n−1) r_3(n)

whenever the displayed argument is positive: the target length does not exceed n(n−1)+73 floor((n−1)/62). Thus the dossier's square ceiling persists into a forward window of width 11n/62−O(1), rather than just one integer. This does not bound the needed signed mean. The separation lemma itself is sharp at every reported rank whenever n>L_m: the correction x_i+x_k−2x_j has magnitude at most L_m, so the displayed choice z_i=in+x_i can only have a triple when i+k=2j, which the witness excludes.

## Replay (Node.js, no floating point)

    let L = [0];
    for (let m=1; m<=63; ++m) {
      let lo=0;
      for (let k=1; k<m; ++k) lo=Math.max(lo,L[k]+L[m-k]);
      for (let N=lo;; ++N) {
        let x=[0], calls=0;
        function visit(i) {
          ++calls;
          if (i>m) return true;
          const hi=N-L[m-i];
          next: for (let y=x[i-1]; y<=hi; ++y) {
            for (let d=1; 2*d<=i; ++d)
              if (y+x[i-2*d]===2*x[i-d]) continue next;
            x[i]=y;
            if (visit(i+1)) return true;
          }
          return false;
        }
        const ok=visit(1);
        if ([32,47,62].includes(m)) console.log(m,N,calls,ok);
        if (ok) { L.push(N); break; }
      }
    }
    console.log(L.join(","));

The prune is inductive: the unchosen suffix of m−i gaps already needs span L_(m−i), independent of its interactions with the prefix; all new equally spaced triples are checked exactly when the last index is placed. At m=62 the complete failed traversals at span 71 and 72 have 40,749 and 456,439 calls, and span 73 gives a witness. The exact certificate is computational; unlike rank 17 in the dossier, this replay has not been ported to Lean.

## What would extend this method to unbounded rank?

By superadditivity, σ=sup_m L_m/m=lim_m L_m/m, possibly infinite. Finite σ is equivalent to existence of an infinite nondecreasing integer list with no equal-index midpoint and uniformly bounded upper slope x_i/i. One direction is by restricting to prefixes. For the other, for any c>σ choose a minimal finite witness x_0,…,x_m. Rebase at a maximizing index j for x_j−cj. Every rebased prefix satisfies x_(j+k)−x_j≤ck. Moreover x_j−cj≥0 and x_m−cm≤−(c−σ)m; since this centered sequence decreases by at most c per step, the remaining length m−j tends to infinity. The integer choices with x_k≤ck are finite at every depth, so a subsequence of these rebased witnesses gives the infinite list. Adding i to x_i makes it strictly increasing with positive lower density, still avoiding all equal-index midpoint relations. This is a structural obstruction on ranked gaps, not a proof that σ is infinite and not an asymptotic for r_3.

## Archive comparisons

[March S309 score pre-filter](https://github.com/eliottcassidy2000/math/commit/4867041e2ae39a3412071d872d63f292f2fec7a9) motivates the separation between sound pruning and exact acceptance: the suffix span is only a necessary condition, and every terminal list still faces every midpoint test. [June S5 dihedral descent](https://github.com/eliottcassidy2000/math/commit/3b51bcf56c65ae951bc7d785b3c7630d8ad6ddda) motivates distinguishing the lower-bound certificate from witness construction: the existence of a sharp rank witness only follows from actual replay. [July S59k per-modulus kernel certificate](https://github.com/eliottcassidy2000/math/commit/b13def82a00a391865103ac29d107359f06abbc6) motivates preserving the boundary case in a reproducible integer ledger. These are proof-method comparisons, not transfers of the underlying conjectures.
