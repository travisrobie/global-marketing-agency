<?php

namespace App\Tags;

use Statamic\Tags\Tags;

use DeviceDetector\ClientHints;
use DeviceDetector\DeviceDetector;
use DeviceDetector\Parser\Device\AbstractDeviceParser;

class Device extends Tags
{

    /**
     * The {{ device }} tag.
     *
     * @return string|array
     */
    public function index(){

      $userAgent = $_SERVER['HTTP_USER_AGENT'];
      $dd = new DeviceDetector($userAgent);
      $dd->parse();

      if($dd->isSmartphone()){
        if($dd->isTablet()){
          return "tablet";
        }else{
          return "smartphone";
        }
      }else{
        return "desktop";
      }
    }

    /**
     * The {{ device:example }} tag.
     *
     * @return string|array
     */
    public function example()
    {
        //
    }
}
