import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Style from './IPFS.module.css';
import images from "../../assets";
import Image from "next/image";
import { Loader } from '../index';
const IPFS = ({ setMessage, handleFileUpload }) => {
  const [Images, setImages] = useState([]);
  const [cids, setCids] = useState([]);
  const [loading, setLoading] = useState(false);

  const pinataApiKey = '52b82c00094e649bff3c';
  const pinataSecretApiKey = '4fc25186fdb82fb877b6cb7bd2235ad204f468d4de4b184cec210b8abf685809';

  useEffect(() => {
    if (Images.length === 0) return; // No need to proceed if there are no images

    setLoading(true); // Start loading

    const uploadPromises = Images.map((image, index) => {
      const formData = new FormData();
      formData.append('file', image);

      const pinataOptions = JSON.stringify({
        cidVersion: 0,
      });
      formData.append('pinataOptions', pinataOptions);

      return axios.post('https://api.pinata.cloud/pinning/pinFileToIPFS', formData, {
        maxContentLength: Infinity,
        headers: {
          'Content-Type': `multipart/form-data; boundary=${formData._boundary}`,
          'pinata_api_key': pinataApiKey,
          'pinata_secret_api_key': pinataSecretApiKey,
        },
      });
    });

    Promise.all(uploadPromises)
      .then((responses) => {
        const newCids = responses.map(response => `https://ipfs.io/ipfs/${response.data.IpfsHash}`);
        setCids(newCids);
        setMessage(`CID: ${newCids.join(', ')}`);
      })
      .catch((error) => {
        console.error('Error uploading files:', error);
      })
      .finally(() => {
        setLoading(false); // Stop loading
        handleFileUpload();
      });
  }, [Images]);

  const handleFileChange = (e) => {
    const selectedFiles = e.target.files;
    setImages([...Images, ...selectedFiles]);
  };

  return (
    <div className={Style.button}>
      {loading ? (
        <Loader />
      ) : (
        <label htmlFor="filebutton">
          <Image src={images.file} alt="image" width={50} height={50} />
          <input type="file" hidden id="filebutton" onChange={handleFileChange} />
        </label>
      )}
    </div>
  );
};

export default IPFS;
