// convery id to # number with zeros like # 132
export default function getEntryNumber(id) {
    return id.padStart(4, "0");
}
