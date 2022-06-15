<?php
	header("content-type:text/html; charset=utf-8");
	$conn = mysqli_connect("localhost","spacemine","spacemine","spacemineio");
	
	if($conn->connect_error){
		echo $conn -> connect_errorno;
		exit;
	}
	
	$conn-> set_charset("utf8");
	
	$names = $_POST['names'];
	$email = $_POST['email'];
	$subjects = $_POST['subjects'];
	$msg = $_POST['msg'];

	if($names !=="" && $email !=="" && $subjects !=="" && $msg !=="") {
			
		$sql = "INSERT INTO contact	
		(names, email, subjects, msg, dates)
		VALUES
		('$names', '$email', '$subjects', '$msg', NOW())";

		mysqli_query($conn, $sql);
		echo "<meta http-equiv='Refresh' content='1; url=./index.php'/>";
	}
?>