// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title SportBadgeNFT
 * @dev NFT สำหรับแฟนกีฬาบน Chiliz Chain (EVM Compatible)
 * รองรับการเก็บ Metadata URI รายชิ้นเพื่อให้แสดงข้อมูล ทีม/แมตช์ ที่ต่างกันได้
 */
contract SportBadgeNFT is ERC721URIStorage, Ownable {
    uint256 private _nextTokenId;

    // เหตุการณ์เมื่อมีการ Mint สำเร็จ
    event BadgeMinted(address indexed fan, uint256 tokenId, string uri);

    constructor() ERC721("Chiliz Sport Badge", "CSB") Ownable(msg.sender) {}

    /**
     * @dev ฟังก์ชันสำหรับ Mint NFT ให้กับแฟนคลับ
     * @param to ที่อยู่ Wallet ของแฟนคลับ
     * @param uri ลิงก์ IPFS ของ Metadata JSON
     */
    function mintSportBadge(address to, string memory uri) public onlyOwner {
        uint256 tokenId = _nextTokenId++;
        _safeMint(to, tokenId);
        _setTokenURI(tokenId, uri);
        
        emit BadgeMinted(to, tokenId, uri);
    }

    // ฟังก์ชันตรวจสอบ Token ID ล่าสุด
    function getCurrentTokenId() public view returns (uint256) {
        return _nextTokenId;
    }
}
