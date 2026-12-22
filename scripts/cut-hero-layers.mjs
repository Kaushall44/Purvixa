import sharp from "sharp";

// Paths follow the torn edges in the 1200px artwork. All plates share the
// same registration, including the folded ends that pass behind the globe.
const masks = {
  "orange-tip": `M122 432 L206 286 290 290 304 297 346 326 370 336 389 333
    406 343 439 359 466 359 489 367 499 385 520 414 487 410 468 405
    429 408 407 403 371 413 338 431 286 421 245 406 211 410
    Q180 462 168 516 L125 482 Z`,
  "orange-band": `M895 284 L972 282 1040 329 1104 552 1046 646 1018 670
    966 692 931 718 901 752 880 790 819 795 790 803 759 800 732 818
    690 841 640 843 596 858 528 812 556 797 575 768 591 758 610 756
    638 747 665 730 693 708 725 677 734 661 757 642 787 640 818 629
    846 613 867 603 890 594 908 572 933 534 935 525 956 519 984 503
    1003 479 1010 445 1022 417 1006 403 980 392 Q949 333 895 284 Z
    M187 831 L228 839 240 870 262 857 302 859 411 876 515 875 495 891
    463 917 420 915 395 928 358 949 319 947 275 939 214 951 172 862 Z`,
  "lilac-band": `M94 637 L116 585 161 559 Q155 619 162 666 L148 687
    168 696 184 712 254 714 276 723 299 716 334 733 357 751 379 766
    405 775 455 774 485 794 510 806 536 813 577 822 601 842 636 856
    657 885 623 886 591 891 552 883 506 875 472 882 454 881 425 888
    390 878 331 865 288 874 260 859 230 847 190 835 131 797 Z`,
  "lilac-tip": `M1034 702 L1079 742 1078 799 980 952 895 983 853 984
    810 967 763 966 717 966 657 958 657 950 677 940 719 923 747 901
    778 900 812 900 845 886 871 885 910 856 940 846 979 844 1007 839
    1023 821 1008 788 Q1024 745 1034 702 Z
    M652 1049 Q753 1037 836 981 L895 976 889 1017 758 1087 665 1080 Z`,
};

const output = "public/art/optimized";
for (const [name, path] of Object.entries(masks)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200"><path d="${path}"/></svg>`;
  await sharp("art-source/hero-globe.png").resize(1200)
    .composite([{ input: Buffer.from(svg), blend: "dest-in" }])
    .webp({ quality: 84 }).toFile(`${output}/${name}.webp`);
}
for (const width of [640, 1200]) {
  await sharp(`${output}/globe-base.webp`).resize(width).avif({ quality: 60 })
    .toFile(`${output}/globe-base-${width}.avif`);
}
