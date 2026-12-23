import { useId } from "react";
export default function Heart() {
  const uid = useId();
  return (
    <svg className="c-heart" viewBox="0 0 560 550" aria-hidden="true">
      <defs>
        <linearGradient id={uid + "-ink-c"} x1="0" x2=".9" y1="0" y2="1">
          <stop stopColor="#ff9785" />
          <stop offset=".43" stopColor="#e83b51" />
          <stop offset=".85" stopColor="#990f34" />
          <stop offset="1" stopColor="#410a24" />
        </linearGradient>
        <pattern
          id={uid + "-hatch"}
          width="4"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-28)"
        >
          <path d="M1 0v6" stroke="#490421" strokeWidth="1" opacity=".38" />
        </pattern>
        <clipPath id={uid + "-clipheart"}>
          <path d="M268 150C198 91 110 180 123 295C133 380 258 470 381 490C450 501 455 381 421 276C403 208 332 170 268 150Z" />
        </clipPath>
      </defs>
      <g
        stroke="#fa6575"
        strokeWidth="1.4"
        fill={"url(#" + uid + "-ink-c)"}
        transform="rotate(-8 280 270)"
      >
        <path d="M184 164L157 66Q176 51 206 51L238 169M313 233L366 121L392 139L374 163L421 152L431 174L382 194L367 237Z" />
        <path
          strokeWidth="24"
          fill="none"
          stroke="#e84b5d"
          d="M221 82L203 24M248 76L247 13M274 87L294 28"
        />
        <path d="M205 155C195 107 204 61 252 54C293 49 336 86 344 162L306 172Q288 93 250 103Q229 111 243 162Z" />
        <path d="M268 150C198 91 110 180 123 295C133 380 258 470 381 490C450 501 455 381 421 276C403 208 332 170 268 150Z" />
        <path
          d="M268 150C198 91 110 180 123 295C133 380 258 470 381 490C450 501 455 381 421 276C403 208 332 170 268 150Z"
          fill={"url(#" + uid + "-hatch)"}
        />
        <g clipPath={"url(#" + uid + "-clipheart)"} fill="none">
          <path
            d="M119 135Q218 146 275 222Q326 238 375 504"
            stroke="#400822"
            strokeWidth="1.55"
            opacity=".54"
          />
          <path
            d="M118 140Q219.3 149.2 278 226Q327 244 377.5 500"
            stroke="#400822"
            strokeWidth="1.539036617812683"
            opacity=".54"
          />
          <path
            d="M117 145Q220.6 152.4 281 230Q328 250 380 496"
            stroke="#400822"
            strokeWidth="1.506583546701587"
            opacity=".54"
          />
          <path
            d="M116 150Q221.9 155.6 284 234Q329 256 382.5 492"
            stroke="#400822"
            strokeWidth="1.453934588200323"
            opacity=".54"
          />
          <path
            d="M115 155Q223.2 158.8 287 238Q330 262 385 488"
            stroke="#400822"
            strokeWidth="1.383188690140941"
            opacity=".54"
          />
          <path
            d="M114 160Q224.5 162 290 242Q331 268 387.5 484"
            stroke="#400822"
            strokeWidth="1.297166268227477"
            opacity=".54"
          />
          <path
            d="M113 165Q225.8 165.2 293 246Q332 274 390 480"
            stroke="#400822"
            strokeWidth="1.1992967649621704"
            opacity=".54"
          />
          <path
            d="M112 170Q227.1 168.4 296 250Q333 280 392.5 476"
            stroke="#400822"
            strokeWidth="1.0934819285951325"
            opacity=".54"
          />
          <path
            d="M111 175Q228.4 171.6 299 254Q334 286 395 472"
            stroke="#400822"
            strokeWidth="0.9839402627342911"
            opacity=".54"
          />
          <path
            d="M110 180Q229.7 174.8 302 258Q335 292 397.5 468"
            stroke="#400822"
            strokeWidth="0.875038847918802"
            opacity=".54"
          />
          <path
            d="M109 185Q231 178 305 262Q336 298 400 464"
            stroke="#400822"
            strokeWidth="0.7711192398990716"
            opacity=".54"
          />
          <path
            d="M108 190Q232.3 181.2 308 266Q337 304 402.5 460"
            stroke="#400822"
            strokeWidth="0.6763243855095598"
            opacity=".54"
          />
          <path
            d="M107 195Q233.6 184.4 311 270Q338 310 405 456"
            stroke="#400822"
            strokeWidth="0.5944334564523148"
            opacity=".54"
          />
          <path
            d="M106 200Q234.9 187.6 314 274Q339 316 407.5 452"
            stroke="#400822"
            strokeWidth="0.528711185647079"
            opacity=".54"
          />
          <path
            d="M105 205Q236.2 190.8 317 278Q340 322 410 448"
            stroke="#400822"
            strokeWidth="0.4817777126322379"
            opacity=".54"
          />
          <path
            d="M104 210Q237.5 194 320 282Q341 328 412.5 444"
            stroke="#400822"
            strokeWidth="0.45550412686975494"
            opacity=".54"
          />
          <path
            d="M103 215Q238.8 197.2 323 286Q342 334 415 440"
            stroke="#400822"
            strokeWidth="0.4509378733128857"
            opacity=".54"
          />
          <path
            d="M102 220Q240.1 200.4 326 290Q343 340 417.5 436"
            stroke="#400822"
            strokeWidth="0.4682609940812965"
            opacity=".54"
          />
          <path
            d="M101 225Q241.4 203.6 329 294Q344 346 420 432"
            stroke="#400822"
            strokeWidth="0.5067828710162191"
            opacity=".54"
          />
          <path
            d="M100 230Q242.7 206.8 332 298Q345 352 422.5 428"
            stroke="#400822"
            strokeWidth="0.5649677584470709"
            opacity=".54"
          />
          <path
            d="M99 235Q244 210 335 302Q346 358 425 424"
            stroke="#400822"
            strokeWidth="0.6404960085250134"
            opacity=".54"
          />
          <path
            d="M98 240Q245.3 213.2 338 306Q347 364 427.5 420"
            stroke="#400822"
            strokeWidth="0.7303565482626153"
            opacity=".54"
          />
          <path
            d="M97 245Q246.6 216.4 341 310Q348 370 430 416"
            stroke="#400822"
            strokeWidth="0.8309669215118693"
            opacity=".54"
          />
          <path
            d="M96 250Q247.9 219.60000000000002 344 314Q349 376 432.5 412"
            stroke="#400822"
            strokeWidth="0.9383161101857203"
            opacity=".54"
          />
          <path
            d="M95 255Q249.2 222.8 347 318Q350 382 435 408"
            stroke="#400822"
            strokeWidth="1.048124440891696"
            opacity=".54"
          />
          <path
            d="M94 260Q250.5 226 350 322Q351 388 437.5 404"
            stroke="#400822"
            strokeWidth="1.1560142020047746"
            opacity=".54"
          />
          <path
            d="M93 265Q251.8 229.2 353 326Q352 394 440 400"
            stroke="#400822"
            strokeWidth="1.2576841692152074"
            opacity=".54"
          />
          <path
            d="M92 270Q253.1 232.4 356 330Q353 400 442.5 396"
            stroke="#400822"
            strokeWidth="1.349081081768449"
            opacity=".54"
          />
          <path
            d="M91 275Q254.4 235.60000000000002 359 334Q354 406 445 392"
            stroke="#400822"
            strokeWidth="1.4265612331806377"
            opacity=".54"
          />
          <path
            d="M90 280Q255.7 238.8 362 338Q355 412 447.5 388"
            stroke="#400822"
            strokeWidth="1.4870357343177256"
            opacity=".54"
          />
          <path
            d="M89 285Q257 242 365 342Q356 418 450 384"
            stroke="#400822"
            strokeWidth="1.5280936576577013"
            opacity=".54"
          />
          <path
            d="M88 290Q258.3 245.2 368 346Q357 424 452.5 380"
            stroke="#400822"
            strokeWidth="1.5480981533627696"
            opacity=".54"
          />
          <path
            d="M87 295Q259.6 248.4 371 350Q358 430 455 376"
            stroke="#400822"
            strokeWidth="1.546251705317006"
            opacity=".54"
          />
          <path
            d="M86 300Q260.9 251.60000000000002 374 354Q359 436 457.5 372"
            stroke="#400822"
            strokeWidth="1.5226279255771913"
            opacity=".54"
          />
          <path
            d="M85 305Q262.2 254.8 377 358Q360 442 460 368"
            stroke="#400822"
            strokeWidth="1.4781686196924038"
            opacity=".54"
          />
          <path
            d="M84 310Q263.5 258 380 362Q361 448 462.5 364"
            stroke="#400822"
            strokeWidth="1.4146462398888175"
            opacity=".54"
          />
          <path
            d="M83 315Q264.8 261.2 383 366Q362 454 465 360"
            stroke="#400822"
            strokeWidth="1.33459322299274"
            opacity=".54"
          />
          <path
            d="M82 320Q266.1 264.4 386 370Q363 460 467.5 356"
            stroke="#400822"
            strokeWidth="1.2412010301659147"
            opacity=".54"
          />
          <path
            d="M81 325Q267.4 267.6 389 374Q364 466 470 352"
            stroke="#400822"
            strokeWidth="1.1381929134202402"
            opacity=".54"
          />
          <path
            d="M80 330Q268.7 270.8 392 378Q365 472 472.5 348"
            stroke="#400822"
            strokeWidth="1.0296754813094569"
            opacity=".54"
          />
          <path
            d="M79 335Q270 274 395 382Q366 478 475 344"
            stroke="#400822"
            strokeWidth="0.9199749814052626"
            opacity=".54"
          />
          <path
            d="M78 340Q271.3 277.20000000000005 398 386Q367 484 477.5 340"
            stroke="#400822"
            strokeWidth="0.8134648264588901"
            opacity=".54"
          />
          <path
            d="M77 345Q272.6 280.4 401 390Q368 490 480 336"
            stroke="#400822"
            strokeWidth="0.7143912402358229"
            opacity=".54"
          />
          <path
            d="M76 350Q273.9 283.6 404 394Q369 496 482.5 332"
            stroke="#400822"
            strokeWidth="0.6267039739739931"
            opacity=".54"
          />
          <path
            d="M104 200C133 362 238 474 412 496"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M108 200C135 362 238 470 412 494"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M112 200C137 362 238 466 412 492"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M116 200C139 362 238 462 412 490"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M120 200C141 362 238 458 412 488"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M124 200C143 362 238 454 412 486"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M128 200C145 362 238 450 412 484"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M132 200C147 362 238 446 412 482"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M136 200C149 362 238 442 412 480"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M140 200C151 362 238 438 412 478"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M144 200C153 362 238 434 412 476"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M148 200C155 362 238 430 412 474"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M152 200C157 362 238 426 412 472"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M156 200C159 362 238 422 412 470"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M160 200C161 362 238 418 412 468"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M164 200C163 362 238 414 412 466"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M168 200C165 362 238 410 412 464"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M172 200C167 362 238 406 412 462"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M176 200C169 362 238 402 412 460"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M180 200C171 362 238 398 412 458"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M184 200C173 362 238 394 412 456"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M188 200C175 362 238 390 412 454"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M192 200C177 362 238 386 412 452"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M196 200C179 362 238 382 412 450"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M200 200C181 362 238 378 412 448"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M204 200C183 362 238 374 412 446"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M208 200C185 362 238 370 412 444"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M212 200C187 362 238 366 412 442"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M216 200C189 362 238 362 412 440"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M220 200C191 362 238 358 412 438"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M224 200C193 362 238 354 412 436"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M228 200C195 362 238 350 412 434"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M232 200C197 362 238 346 412 432"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M236 200C199 362 238 342 412 430"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M240 200C201 362 238 338 412 428"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M244 200C203 362 238 334 412 426"
            stroke="#ffae8b"
            opacity=".26"
          />
          <path
            d="M248 200C205 362 238 330 412 424"
            stroke="#ffae8b"
            opacity=".26"
          />
        </g>
        <path d="M150 205Q130 115 208 130C239 119 250 149 228 163Q179 178 150 205Z" />
        <path d="M252 190Q242 117 337 110L397 89L411 124Q367 145 339 146C321 149 295 184 302 206Z" />
        <path d="M303 196Q343 134 390 176Q423 201 399 226Q346 194 303 196Z" />
        <g fill="none" stroke="#ffba95" strokeLinecap="round">
          <path
            strokeWidth="8"
            d="M240 175Q288 203 277 244T302 331Q356 362 362 421"
          />
          <path
            strokeWidth="5"
            d="M259 194Q221 189 179 224T126 252M275 231C252 258 201 271 191 332M289 316Q317 322 324 300Q354 263 395 283M278 228C320 214 340 240 351 251M340 365Q311 371 288 394"
          />
          <path
            strokeWidth="2.7"
            d="M345 372Q356 354 403 347M337 373Q310 352 285 358T244 348M365 419Q366 443 399 457M179 224L153 219L138 224M193 211Q188 188 171 194M210 284Q164 289 154 310M238 264L195 255L171 274M354 251Q368 263 393 256M292 223Q323 244 316 276M359 275Q363 304 383 313L405 335M293 391L290 415M191 331L196 360M228 271Q220 305 235 317"
          />
          <path d="M116 230Q124 304 168 345" opacity=".32" />
          <path d="M118 233Q126 307 172 348" opacity=".32" />
          <path d="M120 236Q128 310 176 351" opacity=".32" />
          <path d="M122 239Q130 313 180 354" opacity=".32" />
          <path d="M124 242Q132 316 184 357" opacity=".32" />
          <path d="M126 245Q134 319 188 360" opacity=".32" />
          <path d="M128 248Q136 322 192 363" opacity=".32" />
          <path d="M130 251Q138 325 196 366" opacity=".32" />
          <path d="M132 254Q140 328 200 369" opacity=".32" />
          <path d="M134 257Q142 331 204 372" opacity=".32" />
          <path d="M136 260Q144 334 208 375" opacity=".32" />
          <path d="M138 263Q146 337 212 378" opacity=".32" />
          <path d="M140 266Q148 340 216 381" opacity=".32" />
          <path d="M142 269Q150 343 220 384" opacity=".32" />
          <path d="M144 272Q152 346 224 387" opacity=".32" />
          <path d="M146 275Q154 349 228 390" opacity=".32" />
          <path d="M148 278Q156 352 232 393" opacity=".32" />
          <path d="M150 281Q158 355 236 396" opacity=".32" />
        </g>
        <path
          d="M268 173Q294 203 283 247T310 330Q356 358 367 420M250 188Q194 194 137 244"
          fill="none"
          stroke="#7d1130"
          strokeWidth="3"
        />
      </g>
    </svg>
  );
}
