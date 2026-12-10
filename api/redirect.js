
export default function handler(req, res) {
    res.status(302).setHeader(
        "Location",
        "http://localhost:5000/hackaicon_ethiack_1337_lmao"
    );

    res.end();
}
