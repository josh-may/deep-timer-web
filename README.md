# Deep Timer

Deep Timer is a browser countdown timer for focused work. Choose a 30-, 60-, 90-, or 120-minute preset to start immediately, or select the clock or Custom to set a duration. The clock shows progress and plays a short alarm when time is up.

Press Space to pause or resume and R to reset when focus is outside the controls. The countdown stays in the current browser tab and starts fresh on reload.

## Run locally

Install Node.js 24, then run these commands from the checkout.

```sh
cd code
npm start
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173). The app has no npm dependencies. Set `PORT` or `HOST` to override the defaults of `5173` and `127.0.0.1`.

## Run with Docker

Run these commands from the checkout.

```sh
docker build -t deep-timer ./code
docker run --rm -p 127.0.0.1:5173:5173 deep-timer
```

## Test

```sh
cd code
npm test
```

The tests cover countdown math and HTTP response handling.

## License

[MIT](LICENSE)
